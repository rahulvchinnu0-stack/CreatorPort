import {
  CreatorProfile,
  LinkItem,
  ProductItem,
  OrderItem,
  CustomerItem,
  AnalyticsEvent,
  UserSession,
} from '@/types';

// INITIAL DEMO DATA
export const INITIAL_PROFILES: CreatorProfile[] = [
  {
    id: 'p-alex-morgan',
    userId: 'u-alex-morgan',
    name: 'Alex Morgan',
    username: 'alexmorgan',
    bio: 'Digital creator & entrepreneur helping creators build scalable online micro-businesses.',
    category: 'Creator',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    whatsappNumber: '919876543210',
    location: 'Mumbai, India',
    website: 'https://alexmorgan.design',
    verified: true,
    socialLinks: {
      instagram: 'https://instagram.com/alexmorgan',
      youtube: 'https://youtube.com/@alexmorgan',
      twitter: 'https://x.com/alexmorgan',
      linkedin: 'https://linkedin.com/in/alexmorgan',
      github: 'https://github.com/alexmorgan',
    },
    theme: {
      mode: 'light',
      primaryColor: '#2563EB',
      accentColor: '#0D9488',
      backgroundColor: '#FFFFFF',
      textColor: '#0F172A',
      buttonStyle: 'soft',
      fontFamily: 'jakarta',
      backgroundStyle: 'solid',
    },
    isPublic: true,
    searchIndexable: true,
    createdAt: new Date(Date.now() - 30 * 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'p-sarah-chen',
    userId: 'u-sarah-chen',
    name: 'Sarah Chen',
    username: 'sarahdesign',
    bio: 'Senior UI/UX Designer crafting minimal Figma kits, design tokens, and aesthetic templates.',
    category: 'Designer',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
    whatsappNumber: '919812345678',
    location: 'Bengaluru, India',
    website: 'https://sarahchen.design',
    verified: true,
    socialLinks: {
      instagram: 'https://instagram.com/sarahdesign',
      youtube: 'https://youtube.com/@sarahdesign',
      twitter: 'https://x.com/sarahdesign',
      dribbble: 'https://dribbble.com',
    } as any,
    theme: {
      mode: 'light',
      primaryColor: '#0D9488',
      accentColor: '#10B981',
      backgroundColor: '#F8FAFC',
      textColor: '#0F172A',
      buttonStyle: 'rounded',
      fontFamily: 'outfit',
      backgroundStyle: 'gradient',
    },
    isPublic: true,
    searchIndexable: true,
    createdAt: new Date(Date.now() - 45 * 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'p-tech-ram',
    userId: 'u-tech-ram',
    name: 'Ram Kumar',
    username: 'techwithram',
    bio: 'Full Stack Engineer & Tech Educator sharing modern web development resources & boilerplate code.',
    category: 'Developer',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    whatsappNumber: '919899887766',
    location: 'Hyderabad, India',
    website: 'https://ramkumar.dev',
    verified: true,
    socialLinks: {
      github: 'https://github.com/ramkumar',
      youtube: 'https://youtube.com/@techwithram',
      twitter: 'https://x.com/techwithram',
      linkedin: 'https://linkedin.com/in/ramkumar',
    },
    theme: {
      mode: 'light',
      primaryColor: '#3B82F6',
      accentColor: '#2563EB',
      backgroundColor: '#FFFFFF',
      textColor: '#0F172A',
      buttonStyle: 'square',
      fontFamily: 'mono',
      backgroundStyle: 'solid',
    },
    isPublic: true,
    searchIndexable: true,
    createdAt: new Date(Date.now() - 60 * 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'p-priya-creates',
    userId: 'u-priya-creates',
    name: 'Priya Sharma',
    username: 'priyacreates',
    bio: 'Content Strategist & Storyteller helping creators monetize their audience on Instagram & YouTube.',
    category: 'Educator',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    whatsappNumber: '919765432100',
    location: 'Delhi, India',
    website: 'https://priyasharma.in',
    verified: false,
    socialLinks: {
      instagram: 'https://instagram.com/priyacreates',
      youtube: 'https://youtube.com/@priyacreates',
      linkedin: 'https://linkedin.com/in/priyasharma',
    },
    theme: {
      mode: 'light',
      primaryColor: '#10B981',
      accentColor: '#0D9488',
      backgroundColor: '#FFFFFF',
      textColor: '#0F172A',
      buttonStyle: 'soft',
      fontFamily: 'jakarta',
      backgroundStyle: 'solid',
    },
    isPublic: true,
    searchIndexable: true,
    createdAt: new Date(Date.now() - 15 * 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const INITIAL_LINKS: LinkItem[] = [
  {
    id: 'l-1',
    profileId: 'p-alex-morgan',
    title: '📸 Follow my Instagram for daily tips',
    url: 'https://instagram.com/alexmorgan',
    iconName: 'instagram',
    enabled: true,
    clicksCount: 1420,
    displayOrder: 0,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'l-2',
    profileId: 'p-alex-morgan',
    title: '▶ Subscribe to my YouTube Channel',
    url: 'https://youtube.com/@alexmorgan',
    iconName: 'youtube',
    enabled: true,
    clicksCount: 980,
    displayOrder: 1,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'l-3',
    profileId: 'p-alex-morgan',
    title: '💼 View my Portfolio & Case Studies',
    url: 'https://alexmorgan.design',
    iconName: 'globe',
    enabled: true,
    clicksCount: 650,
    displayOrder: 2,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'l-4',
    profileId: 'p-alex-morgan',
    title: '🚀 Join my Free Creator Community',
    url: 'https://discord.gg/creatorport',
    iconName: 'users',
    enabled: true,
    clicksCount: 890,
    displayOrder: 3,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'l-5',
    profileId: 'p-sarah-chen',
    title: '🎨 Figma Community Templates',
    url: 'https://figma.com/@sarahdesign',
    iconName: 'figma',
    enabled: true,
    clicksCount: 1120,
    displayOrder: 0,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'l-6',
    profileId: 'p-tech-ram',
    title: '💻 GitHub Open Source Projects',
    url: 'https://github.com/ramkumar',
    iconName: 'github',
    enabled: true,
    clicksCount: 2310,
    displayOrder: 0,
    createdAt: new Date().toISOString(),
  },
];

export const INITIAL_PRODUCTS: ProductItem[] = [
  {
    id: 'prod-1',
    profileId: 'p-alex-morgan',
    name: 'Creator Starter Kit',
    description: 'The ultimate bundle with 50+ reel hooks, caption templates, bio formulas, and monetization checklists for digital creators.',
    price: 299,
    currency: 'INR',
    productType: 'Resource',
    category: 'Marketing',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
    fileUrl: 'https://example.com/downloads/creator-starter-kit.zip',
    featured: true,
    active: true,
    viewsCount: 3420,
    buyClicksCount: 420,
    ordersCount: 84,
    createdAt: new Date(Date.now() - 20 * 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'prod-2',
    profileId: 'p-alex-morgan',
    name: 'Instagram Template Bundle',
    description: '30 customizable Canva templates designed to boost engagement, follower conversion, and carousel retention.',
    price: 199,
    currency: 'INR',
    productType: 'Template',
    category: 'Design',
    imageUrl: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=600&q=80',
    fileUrl: 'https://example.com/downloads/canva-templates-link.pdf',
    featured: true,
    active: true,
    viewsCount: 2180,
    buyClicksCount: 310,
    ordersCount: 62,
    createdAt: new Date(Date.now() - 15 * 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'prod-3',
    profileId: 'p-alex-morgan',
    name: 'Digital Business Playbook',
    description: '120-page comprehensive guide on turning your knowledge into profitable digital ebooks, templates, and courses.',
    price: 399,
    currency: 'INR',
    productType: 'Ebook',
    category: 'Business',
    imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
    fileUrl: 'https://example.com/downloads/digital-business-guide.pdf',
    featured: false,
    active: true,
    viewsCount: 1890,
    buyClicksCount: 190,
    ordersCount: 41,
    createdAt: new Date(Date.now() - 10 * 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'prod-4',
    profileId: 'p-sarah-chen',
    name: 'SaaS Design System Kit',
    description: 'Complete Figma design system with 200+ auto-layout UI components, dark mode variants, and responsive layouts.',
    price: 499,
    currency: 'INR',
    productType: 'Design',
    category: 'Design',
    imageUrl: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=600&q=80',
    fileUrl: 'https://example.com/downloads/figma-saas-kit.fig',
    featured: true,
    active: true,
    viewsCount: 1540,
    buyClicksCount: 220,
    ordersCount: 38,
    createdAt: new Date(Date.now() - 25 * 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'prod-5',
    profileId: 'p-tech-ram',
    name: 'Next.js SaaS Boilerplate',
    description: 'Production-ready Next.js 15 starter with Supabase Auth, Tailwind CSS, payment webhooks, and dashboard components.',
    price: 799,
    currency: 'INR',
    productType: 'Software',
    category: 'Development',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80',
    fileUrl: 'https://example.com/downloads/nextjs-saas-boilerplate.zip',
    featured: true,
    active: true,
    viewsCount: 2890,
    buyClicksCount: 380,
    ordersCount: 75,
    createdAt: new Date(Date.now() - 30 * 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const INITIAL_ORDERS: OrderItem[] = [
  {
    id: 'ORD-1001',
    profileId: 'p-alex-morgan',
    productId: 'prod-1',
    productName: 'Creator Starter Kit',
    productPrice: 299,
    quantity: 1,
    totalAmount: 299,
    customerName: 'Rahul Verma',
    customerWhatsapp: '+919811223344',
    customerEmail: 'rahul@example.com',
    customerNote: 'Excited to use the reel hooks!',
    status: 'Paid',
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 86400000).toISOString(),
  },
  {
    id: 'ORD-1002',
    profileId: 'p-alex-morgan',
    productId: 'prod-2',
    productName: 'Instagram Template Bundle',
    productPrice: 199,
    quantity: 2,
    totalAmount: 398,
    customerName: 'Ananya Gupta',
    customerWhatsapp: '+919700112233',
    customerEmail: 'ananya@gmail.com',
    customerNote: 'Please share Canva link on WhatsApp',
    status: 'New',
    createdAt: new Date(Date.now() - 5 * 3600000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'ORD-1003',
    profileId: 'p-alex-morgan',
    productId: 'prod-3',
    productName: 'Digital Business Playbook',
    productPrice: 399,
    quantity: 1,
    totalAmount: 399,
    customerName: 'Vikram Joshi',
    customerWhatsapp: '+919655443322',
    customerEmail: 'vikram.j@domain.com',
    status: 'Payment Pending',
    createdAt: new Date(Date.now() - 1 * 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const INITIAL_CUSTOMERS: CustomerItem[] = [
  {
    id: 'cust-1',
    profileId: 'p-alex-morgan',
    name: 'Rahul Verma',
    whatsapp: '+919811223344',
    email: 'rahul@example.com',
    totalOrders: 2,
    totalSpent: 598,
    lastOrderDate: new Date(Date.now() - 2 * 86400000).toISOString(),
    createdAt: new Date(Date.now() - 10 * 86400000).toISOString(),
  },
  {
    id: 'cust-2',
    profileId: 'p-alex-morgan',
    name: 'Ananya Gupta',
    whatsapp: '+919700112233',
    email: 'ananya@gmail.com',
    totalOrders: 1,
    totalSpent: 398,
    lastOrderDate: new Date(Date.now() - 5 * 3600000).toISOString(),
    createdAt: new Date(Date.now() - 1 * 86400000).toISOString(),
  },
  {
    id: 'cust-3',
    profileId: 'p-alex-morgan',
    name: 'Vikram Joshi',
    whatsapp: '+919655443322',
    email: 'vikram.j@domain.com',
    totalOrders: 1,
    totalSpent: 399,
    lastOrderDate: new Date(Date.now() - 1 * 86400000).toISOString(),
    createdAt: new Date(Date.now() - 1 * 86400000).toISOString(),
  },
];

export const INITIAL_ANALYTICS: AnalyticsEvent[] = [
  { id: 'a-1', profileId: 'p-alex-morgan', eventType: 'profile_view', timestamp: new Date(Date.now() - 1 * 3600000).toISOString() },
  { id: 'a-2', profileId: 'p-alex-morgan', eventType: 'link_click', targetId: 'l-1', targetName: 'Instagram', timestamp: new Date(Date.now() - 2 * 3600000).toISOString() },
  { id: 'a-3', profileId: 'p-alex-morgan', eventType: 'product_view', targetId: 'prod-1', targetName: 'Creator Starter Kit', timestamp: new Date(Date.now() - 3 * 3600000).toISOString() },
  { id: 'a-4', profileId: 'p-alex-morgan', eventType: 'buy_click', targetId: 'prod-1', targetName: 'Creator Starter Kit', timestamp: new Date(Date.now() - 4 * 3600000).toISOString() },
  { id: 'a-5', profileId: 'p-alex-morgan', eventType: 'whatsapp_order', targetId: 'prod-1', targetName: 'Creator Starter Kit', timestamp: new Date(Date.now() - 5 * 3600000).toISOString() },
];

// CLIENT-SIDE LOCAL STORAGE STATE HANDLER WITH REACT LISTENERS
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

  // LOGGED IN USER SESSION
  getCurrentUser(): UserSession | null {
    return this.getStorage<UserSession | null>('user_session', null);
  }

  setCurrentUser(session: UserSession | null) {
    if (session) {
      this.setStorage('user_session', session);
      // Ensure user profile exists in storage
      const profiles = this.getProfiles();
      const existingProf = profiles.find((p) => p.id === session.profileId || p.userId === session.id);
      if (!existingProf) {
        const newProf: CreatorProfile = {
          id: session.profileId || `p-${session.id}`,
          userId: session.id,
          name: session.name || session.email.split('@')[0],
          username: session.username || session.email.split('@')[0].toLowerCase().replace(/[^a-z0-9]/g, ''),
          bio: 'Digital creator & entrepreneur',
          category: 'Creator',
          avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
          whatsappNumber: session.whatsappNumber || '',
          verified: false,
          socialLinks: {},
          theme: {
            mode: 'light',
            primaryColor: '#2563EB',
            accentColor: '#0D9488',
            backgroundColor: '#FFFFFF',
            textColor: '#0F172A',
            buttonStyle: 'soft',
            fontFamily: 'jakarta',
            backgroundStyle: 'solid',
          },
          isPublic: true,
          searchIndexable: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        this.saveProfile(newProf);
      }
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

  saveProfile(updated: CreatorProfile): void {
    const profiles = this.getProfiles();
    const index = profiles.findIndex((p) => p.id === updated.id);
    if (index >= 0) {
      profiles[index] = { ...updated, updatedAt: new Date().toISOString() };
    } else {
      profiles.push({ ...updated, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
    }
    this.setStorage('profiles', profiles);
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

  saveLinks(profileId: string, links: LinkItem[]): void {
    const allLinks = this.getStorage<LinkItem[]>('links', INITIAL_LINKS);
    const otherLinks = allLinks.filter((l) => l.profileId !== profileId);
    this.setStorage('links', [...otherLinks, ...links]);
  }

  recordLinkClick(linkId: string): void {
    const allLinks = this.getStorage<LinkItem[]>('links', INITIAL_LINKS);
    const link = allLinks.find((l) => l.id === linkId);
    if (link) {
      link.clicksCount += 1;
      this.setStorage('links', allLinks);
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

  saveProduct(product: ProductItem): void {
    const products = this.getStorage<ProductItem[]>('products', INITIAL_PRODUCTS);
    const index = products.findIndex((p) => p.id === product.id);
    if (index >= 0) {
      products[index] = { ...product, updatedAt: new Date().toISOString() };
    } else {
      products.push({ ...product, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
    }
    this.setStorage('products', products);
  }

  deleteProduct(id: string): void {
    const products = this.getStorage<ProductItem[]>('products', INITIAL_PRODUCTS);
    this.setStorage('products', products.filter((p) => p.id !== id));
  }

  recordProductView(productId: string): void {
    const products = this.getStorage<ProductItem[]>('products', INITIAL_PRODUCTS);
    const prod = products.find((p) => p.id === productId);
    if (prod) {
      prod.viewsCount += 1;
      this.setStorage('products', products);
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

  getAllOrders(): OrderItem[] {
    return this.getStorage<OrderItem[]>('orders', INITIAL_ORDERS);
  }

  createOrder(orderData: Omit<OrderItem, 'id' | 'createdAt' | 'updatedAt'>): OrderItem {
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

    return newOrder;
  }

  updateOrderStatus(orderId: string, status: OrderItem['status']): void {
    const orders = this.getStorage<OrderItem[]>('orders', INITIAL_ORDERS);
    const order = orders.find((o) => o.id === orderId);
    if (order) {
      order.status = status;
      order.updatedAt = new Date().toISOString();
      this.setStorage('orders', orders);
    }
  }

  // CUSTOMERS
  getCustomers(profileId: string): CustomerItem[] {
    const customers = this.getStorage<CustomerItem[]>('customers', INITIAL_CUSTOMERS);
    return customers.filter((c) => c.profileId === profileId);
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

  recordAnalyticsEvent(event: Omit<AnalyticsEvent, 'id' | 'timestamp'>): void {
    const events = this.getStorage<AnalyticsEvent[]>('analytics', INITIAL_ANALYTICS);
    events.push({
      ...event,
      id: `evt-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      timestamp: new Date().toISOString(),
    });
    this.setStorage('analytics', events);
  }

  // ADMIN METHODS
  getAllCreators(): CreatorProfile[] {
    return this.getProfiles();
  }

  toggleSuspendUser(profileId: string): void {
    const profiles = this.getProfiles();
    const p = profiles.find((x) => x.id === profileId);
    if (p) {
      p.isPublic = !p.isPublic;
      this.saveProfile(p);
    }
  }
}

export const store = new LocalStore();
