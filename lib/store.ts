import {
  CreatorProfile,
  LinkItem,
  ProductItem,
  OrderItem,
  CustomerItem,
  AnalyticsEvent,
  UserSession,
} from '@/types';
import {
  updateProfileDoc,
  saveLink as saveLinkFirestore,
  deleteLinkDoc as deleteLinkFirestore,
  saveProduct as saveProductFirestore,
  deleteProductDoc as deleteProductFirestore,
  createOrderDoc as createOrderFirestore,
  updateOrderStatusDoc as updateOrderStatusFirestore,
  recordAnalyticsEvent as recordAnalyticsFirestore,
  getProfileDoc,
  getLinks as getLinksFirestore,
  getProducts as getProductsFirestore,
  getOrders as getOrdersFirestore,
  getCustomers as getCustomersFirestore,
  getAnalytics as getAnalyticsFirestore,
} from '@/lib/firebase/firestore';

// NO DEMO DATA
export const INITIAL_PROFILES: CreatorProfile[] = [];
export const INITIAL_LINKS: LinkItem[] = [];
export const INITIAL_PRODUCTS: ProductItem[] = [];
export const INITIAL_ORDERS: OrderItem[] = [];
export const INITIAL_CUSTOMERS: CustomerItem[] = [];
export const INITIAL_ANALYTICS: AnalyticsEvent[] = [];

class LocalStore {
  private isBrowser = typeof window !== 'undefined';

  private getStorage<T>(key: string, fallback: T): T {
    if (!this.isBrowser) return fallback;
    try {
      const item = localStorage.getItem(`creatorport_${key}`);
      return item ? JSON.parse(item) : fallback;
    } catch {
      return fallback;
    }
  }

  private setStorage<T>(key: string, value: T): void {
    if (!this.isBrowser) return;
    try {
      localStorage.setItem(`creatorport_${key}`, JSON.stringify(value));
      window.dispatchEvent(new Event('creatorport_data_updated'));
    } catch (e) {
      console.error('Storage write error:', e);
    }
  }

  // SYNC FROM FIRESTORE
  async syncFromFirestore(profileId: string): Promise<void> {
    if (!profileId) return;
    try {
      const [prof, links, products, orders, customers, analytics] = await Promise.all([
        getProfileDoc(profileId),
        getLinksFirestore(profileId),
        getProductsFirestore(profileId),
        getOrdersFirestore(profileId),
        getCustomersFirestore(profileId),
        getAnalyticsFirestore(profileId),
      ]);

      if (prof) {
        this.saveProfileLocal(prof, false);
      }
      this.saveLinksLocal(profileId, links, false);
      this.saveProductsLocal(profileId, products, false);
      this.saveOrdersLocal(profileId, orders, false);
      this.saveCustomersLocal(profileId, customers, false);
      this.saveAnalyticsLocal(profileId, analytics, false);
    } catch (err) {
      console.error('Failed to sync from Firestore:', err);
    }
  }

  // LOGGED IN USER SESSION
  getCurrentUser(): UserSession | null {
    return this.getStorage<UserSession | null>('user_session', null);
  }

  setCurrentUser(session: UserSession | null) {
    if (session) {
      this.setStorage('user_session', session);
    } else {
      if (this.isBrowser) localStorage.removeItem('creatorport_user_session');
      if (this.isBrowser) window.dispatchEvent(new Event('creatorport_data_updated'));
    }
  }

  // PROFILES
  getProfiles(): CreatorProfile[] {
    return this.getStorage<CreatorProfile[]>('profiles', INITIAL_PROFILES);
  }

  getProfileByUsername(username: string): CreatorProfile | undefined {
    const cleanUsername = username.replace(/^@/, '').toLowerCase();
    const profiles = this.getProfiles();
    return profiles.find((p) => p.username.toLowerCase() === cleanUsername);
  }

  getProfileById(id: string): CreatorProfile | undefined {
    const profiles = this.getProfiles();
    return profiles.find((p) => p.id === id);
  }

  private saveProfileLocal(updated: CreatorProfile, syncToFirestore = true): void {
    const profiles = this.getProfiles();
    const index = profiles.findIndex((p) => p.id === updated.id);
    if (index >= 0) {
      profiles[index] = { ...updated, updatedAt: new Date().toISOString() };
    } else {
      profiles.push({ ...updated, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
    }
    this.setStorage('profiles', profiles);

    if (syncToFirestore) {
      updateProfileDoc(updated.id, updated).catch((err) =>
        console.error('Firestore saveProfile error:', err)
      );
    }
  }

  saveProfile(updated: CreatorProfile): void {
    this.saveProfileLocal(updated, true);
  }

  saveProfileTheme(profileId: string, theme: CreatorProfile['theme']): void {
    const profiles = this.getProfiles();
    const profile = profiles.find((p) => p.id === profileId);
    if (profile) {
      profile.theme = theme;
      this.saveProfile(profile);
    }
  }

  checkUsernameAvailable(username: string, currentProfileId?: string): boolean {
    const clean = username.replace(/^@/, '').trim().toLowerCase();
    if (!clean) return false;
    const profiles = this.getProfiles();
    const existing = profiles.find((p) => p.username.toLowerCase() === clean);
    if (!existing) return true;
    return existing.id === currentProfileId;
  }

  // LINKS
  getLinks(profileId: string): LinkItem[] {
    const links = this.getStorage<LinkItem[]>('links', INITIAL_LINKS);
    return links
      .filter((l) => l.profileId === profileId)
      .sort((a, b) => a.displayOrder - b.displayOrder);
  }

  private saveLinksLocal(profileId: string, links: LinkItem[], syncToFirestore = true): void {
    const allLinks = this.getStorage<LinkItem[]>('links', INITIAL_LINKS);
    const otherLinks = allLinks.filter((l) => l.profileId !== profileId);
    this.setStorage('links', [...otherLinks, ...links]);

    if (syncToFirestore) {
      Promise.all(links.map((l) => saveLinkFirestore(profileId, l))).catch((err) =>
        console.error('Firestore saveLinks error:', err)
      );
    }
  }

  saveLinks(profileId: string, links: LinkItem[]): void {
    this.saveLinksLocal(profileId, links, true);
  }

  recordLinkClick(linkId: string): void {
    const allLinks = this.getStorage<LinkItem[]>('links', INITIAL_LINKS);
    const link = allLinks.find((l) => l.id === linkId);
    if (link) {
      link.clicksCount += 1;
      this.setStorage('links', allLinks);
      saveLinkFirestore(link.profileId, link).catch((e) => console.error(e));
      this.recordAnalyticsEvent({
        profileId: link.profileId,
        eventType: 'link_click',
        targetId: link.id,
        targetName: link.title,
      });
    }
  }

  // PRODUCTS
  getProducts(profileId: string): ProductItem[] {
    const products = this.getStorage<ProductItem[]>('products', INITIAL_PRODUCTS);
    return products.filter((p) => p.profileId === profileId);
  }

  getProductById(id: string): ProductItem | undefined {
    const products = this.getStorage<ProductItem[]>('products', INITIAL_PRODUCTS);
    return products.find((p) => p.id === id);
  }

  private saveProductsLocal(profileId: string, products: ProductItem[], syncToFirestore = true): void {
    const allProds = this.getStorage<ProductItem[]>('products', INITIAL_PRODUCTS);
    const otherProds = allProds.filter((p) => p.profileId !== profileId);
    this.setStorage('products', [...otherProds, ...products]);

    if (syncToFirestore) {
      Promise.all(products.map((p) => saveProductFirestore(profileId, p))).catch((err) =>
        console.error('Firestore saveProducts error:', err)
      );
    }
  }

  saveProduct(product: ProductItem): void {
    const products = this.getStorage<ProductItem[]>('products', INITIAL_PRODUCTS);
    const index = products.findIndex((p) => p.id === product.id);
    if (index >= 0) {
      products[index] = { ...product, updatedAt: new Date().toISOString() };
    } else {
      products.push({ ...product, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
    }
    this.setStorage('products', products);

    saveProductFirestore(product.profileId, product).catch((err) =>
      console.error('Firestore saveProduct error:', err)
    );
  }

  deleteProduct(id: string): void {
    const products = this.getStorage<ProductItem[]>('products', INITIAL_PRODUCTS);
    const prod = products.find((p) => p.id === id);
    this.setStorage('products', products.filter((p) => p.id !== id));

    if (prod) {
      deleteProductFirestore(prod.profileId, id).catch((err) =>
        console.error('Firestore deleteProduct error:', err)
      );
    }
  }

  recordProductView(productId: string): void {
    const products = this.getStorage<ProductItem[]>('products', INITIAL_PRODUCTS);
    const prod = products.find((p) => p.id === productId);
    if (prod) {
      prod.viewsCount += 1;
      this.setStorage('products', products);
      saveProductFirestore(prod.profileId, prod).catch((e) => console.error(e));
      this.recordAnalyticsEvent({
        profileId: prod.profileId,
        eventType: 'product_view',
        targetId: prod.id,
        targetName: prod.name,
      });
    }
  }

  recordBuyClick(productId: string): void {
    const products = this.getStorage<ProductItem[]>('products', INITIAL_PRODUCTS);
    const prod = products.find((p) => p.id === productId);
    if (prod) {
      prod.buyClicksCount += 1;
      this.setStorage('products', products);
      saveProductFirestore(prod.profileId, prod).catch((e) => console.error(e));
      this.recordAnalyticsEvent({
        profileId: prod.profileId,
        eventType: 'buy_click',
        targetId: prod.id,
        targetName: prod.name,
      });
    }
  }

  // ORDERS & WHATSAPP
  getOrders(profileId: string): OrderItem[] {
    const orders = this.getStorage<OrderItem[]>('orders', INITIAL_ORDERS);
    return orders.filter((o) => o.profileId === profileId).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  private saveOrdersLocal(profileId: string, orders: OrderItem[], syncToFirestore = true): void {
    const allOrders = this.getStorage<OrderItem[]>('orders', INITIAL_ORDERS);
    const otherOrders = allOrders.filter((o) => o.profileId !== profileId);
    this.setStorage('orders', [...otherOrders, ...orders]);
  }

  async createOrder(orderData: Omit<OrderItem, 'id' | 'createdAt' | 'updatedAt'>): Promise<OrderItem> {
    const orders = this.getStorage<OrderItem[]>('orders', INITIAL_ORDERS);
    const newOrder: OrderItem = {
      ...orderData,
      id: `ORD-${1000 + orders.length + 1}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    orders.unshift(newOrder);
    this.setStorage('orders', orders);

    // Update Product Order Count
    const products = this.getStorage<ProductItem[]>('products', INITIAL_PRODUCTS);
    const prod = products.find((p) => p.id === orderData.productId);
    if (prod) {
      prod.ordersCount += orderData.quantity;
      this.setStorage('products', products);
    }

    // Update or Create Customer Record
    this.updateCustomerFromOrder(newOrder);

    // Record Analytics Event
    this.recordAnalyticsEvent({
      profileId: orderData.profileId,
      eventType: 'whatsapp_order',
      targetId: newOrder.id,
      targetName: `${orderData.productName} (₹${orderData.totalAmount})`,
    });

    // Write to Firestore
    try {
      await createOrderFirestore(orderData.profileId, newOrder);
    } catch (err) {
      console.error('Firestore createOrder error:', err);
    }

    return newOrder;
  }

  updateOrderStatus(orderId: string, status: OrderItem['status']): void {
    const orders = this.getStorage<OrderItem[]>('orders', INITIAL_ORDERS);
    const order = orders.find((o) => o.id === orderId);
    if (order) {
      order.status = status;
      order.updatedAt = new Date().toISOString();
      this.setStorage('orders', orders);

      updateOrderStatusFirestore(order.profileId, orderId, status).catch((err) =>
        console.error('Firestore updateOrderStatus error:', err)
      );
    }
  }

  // CUSTOMERS
  getCustomers(profileId: string): CustomerItem[] {
    const customers = this.getStorage<CustomerItem[]>('customers', INITIAL_CUSTOMERS);
    return customers.filter((c) => c.profileId === profileId);
  }

  private saveCustomersLocal(profileId: string, customers: CustomerItem[], syncToFirestore = true): void {
    const allCustomers = this.getStorage<CustomerItem[]>('customers', INITIAL_CUSTOMERS);
    const otherCustomers = allCustomers.filter((c) => c.profileId !== profileId);
    this.setStorage('customers', [...otherCustomers, ...customers]);
  }

  private updateCustomerFromOrder(order: OrderItem): void {
    const customers = this.getStorage<CustomerItem[]>('customers', INITIAL_CUSTOMERS);
    const existing = customers.find((c) => c.profileId === order.profileId && c.whatsapp === order.customerWhatsapp);
    if (existing) {
      existing.totalOrders += 1;
      existing.totalSpent += order.totalAmount;
      existing.lastOrderDate = new Date().toISOString();
      if (order.customerEmail && !existing.email) existing.email = order.customerEmail;
    } else {
      customers.push({
        id: `cust-${Date.now()}`,
        profileId: order.profileId,
        name: order.customerName,
        whatsapp: order.customerWhatsapp,
        email: order.customerEmail,
        totalOrders: 1,
        totalSpent: order.totalAmount,
        lastOrderDate: new Date().toISOString(),
        createdAt: new Date().toISOString(),
      });
    }
    this.setStorage('customers', customers);
  }

  recordProfileView(profileId: string): void {
    this.recordAnalyticsEvent({
      profileId,
      eventType: 'profile_view',
      targetName: 'Profile Page View',
    });
  }

  // ANALYTICS
  getAnalyticsEvents(profileId: string): AnalyticsEvent[] {
    const events = this.getStorage<AnalyticsEvent[]>('analytics', INITIAL_ANALYTICS);
    return events.filter((e) => e.profileId === profileId);
  }

  private saveAnalyticsLocal(profileId: string, analytics: AnalyticsEvent[], syncToFirestore = true): void {
    const allAnalytics = this.getStorage<AnalyticsEvent[]>('analytics', INITIAL_ANALYTICS);
    const otherAnalytics = allAnalytics.filter((a) => a.profileId !== profileId);
    this.setStorage('analytics', [...otherAnalytics, ...analytics]);
  }

  recordAnalyticsEvent(event: Omit<AnalyticsEvent, 'id' | 'timestamp'>): void {
    const events = this.getStorage<AnalyticsEvent[]>('analytics', INITIAL_ANALYTICS);
    const newEvt = {
      ...event,
      id: `evt-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      timestamp: new Date().toISOString(),
    };
    events.push(newEvt);
    this.setStorage('analytics', events);

    recordAnalyticsFirestore(event.profileId, newEvt).catch((err) =>
      console.error('Firestore recordAnalytics error:', err)
    );
  }
}

export const store = new LocalStore();
