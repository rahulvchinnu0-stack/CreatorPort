import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  getDocs,
  query,
  where,
  orderBy,
  addDoc,
  deleteDoc,
  increment,
  limit
} from 'firebase/firestore';
import { db } from './config';
import { CreatorProfile, LinkItem, ProductItem, OrderItem, CustomerItem, AnalyticsEvent } from '@/types';

// ================= USER & PROFILE =================

export async function getUserDoc(uid: string) {
  try {
    const userRef = doc(db, 'users', uid);
    const snap = await getDoc(userRef);
    if (snap.exists()) {
      return snap.data();
    }
    return null;
  } catch (err) {
    console.error('Error fetching user doc:', err);
    return null;
  }
}

export async function createUserDoc(uid: string, data: { email: string; displayName: string; photoURL?: string; role?: string }) {
  try {
    const userRef = doc(db, 'users', uid);
    const snap = await getDoc(userRef);
    if (!snap.exists()) {
      const userData = {
        uid,
        email: data.email,
        displayName: data.displayName || data.email.split('@')[0],
        photoURL: data.photoURL || '',
        role: data.role || 'creator',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      await setDoc(userRef, userData);
      return userData;
    }
    return snap.data();
  } catch (err) {
    console.error('Error creating user doc:', err);
    throw err;
  }
}

export async function getProfileDoc(uid: string): Promise<CreatorProfile | null> {
  try {
    const profRef = doc(db, 'profiles', uid);
    const snap = await getDoc(profRef);
    if (snap.exists()) {
      return snap.data() as CreatorProfile;
    }
    return null;
  } catch (err) {
    console.error('Error getting profile doc:', err);
    return null;
  }
}

export async function getProfileByUsername(username: string): Promise<CreatorProfile | null> {
  try {
    const q = query(collection(db, 'profiles'), where('username', '==', username.toLowerCase()), limit(1));
    const snap = await getDocs(q);
    if (!snap.empty) {
      return snap.docs[0].data() as CreatorProfile;
    }
    return null;
  } catch (err) {
    console.error('Error getting profile by username:', err);
    return null;
  }
}

export async function createOrEnsureProfileDoc(uid: string, defaultData: Partial<CreatorProfile>): Promise<CreatorProfile> {
  try {
    const profRef = doc(db, 'profiles', uid);
    const snap = await getDoc(profRef);
    if (snap.exists()) {
      return snap.data() as CreatorProfile;
    }

    const baseUsername = (defaultData.username || defaultData.name || 'creator').toLowerCase().replace(/[^a-z0-9]/g, '');
    let finalUsername = baseUsername || 'creator';
    
    // Check username availability
    const existing = await getProfileByUsername(finalUsername);
    if (existing) {
      finalUsername = `${finalUsername}${Math.floor(Math.random() * 1000)}`;
    }

    const newProfile: CreatorProfile = {
      id: uid,
      userId: uid,
      name: defaultData.name || 'Creator',
      username: finalUsername,
      bio: defaultData.bio || 'Digital creator & entrepreneur',
      category: defaultData.category || 'Creator',
      avatarUrl: defaultData.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      whatsappNumber: defaultData.whatsappNumber || '',
      verified: false,
      socialLinks: defaultData.socialLinks || {},
      theme: defaultData.theme || {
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

    await setDoc(profRef, newProfile);
    return newProfile;
  } catch (err) {
    console.error('Error creating profile doc:', err);
    throw err;
  }
}

export async function updateProfileDoc(uid: string, updates: Partial<CreatorProfile>) {
  try {
    const profRef = doc(db, 'profiles', uid);
    const payload = {
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    await updateDoc(profRef, payload);
  } catch (err) {
    console.error('Error updating profile doc:', err);
    throw err;
  }
}

// Check username availability
export async function isUsernameAvailable(username: string, currentUid?: string): Promise<boolean> {
  const clean = username.trim().toLowerCase();
  if (!clean) return false;
  const q = query(collection(db, 'profiles'), where('username', '==', clean));
  const snap = await getDocs(q);
  if (snap.empty) return true;
  if (currentUid && snap.docs.length === 1 && snap.docs[0].id === currentUid) {
    return true;
  }
  return false;
}

// ================= LINKS =================

export async function getLinks(uid: string): Promise<LinkItem[]> {
  try {
    const q = query(collection(db, 'profiles', uid, 'links'), orderBy('displayOrder', 'asc'));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() } as LinkItem));
  } catch (err) {
    console.error('Error getting links:', err);
    return [];
  }
}

export async function saveLink(uid: string, link: Partial<LinkItem>): Promise<LinkItem> {
  try {
    const linksRef = collection(db, 'profiles', uid, 'links');
    const linkId = link.id || `link-${Date.now()}`;
    const docRef = doc(linksRef, linkId);
    
    const dataToSave: LinkItem = {
      id: linkId,
      profileId: uid,
      title: link.title || 'Untitled Link',
      url: link.url || 'https://',
      iconName: link.iconName || 'globe',
      thumbnailUrl: link.thumbnailUrl || '',
      enabled: link.enabled !== undefined ? link.enabled : true,
      displayOrder: link.displayOrder || 0,
      clicksCount: link.clicksCount || 0,
      createdAt: link.createdAt || new Date().toISOString(),
    };

    await setDoc(docRef, dataToSave);
    return dataToSave;
  } catch (err) {
    console.error('Error saving link:', err);
    throw err;
  }
}

export async function deleteLinkDoc(uid: string, linkId: string) {
  try {
    const docRef = doc(db, 'profiles', uid, 'links', linkId);
    await deleteDoc(docRef);
  } catch (err) {
    console.error('Error deleting link:', err);
    throw err;
  }
}

export async function incrementLinkClicks(creatorId: string, linkId: string) {
  try {
    const docRef = doc(db, 'profiles', creatorId, 'links', linkId);
    await updateDoc(docRef, {
      clicksCount: increment(1),
    });
  } catch (err) {
    console.error('Error incrementing link clicks:', err);
  }
}

// ================= PRODUCTS =================

export async function getProducts(uid: string): Promise<ProductItem[]> {
  try {
    const q = query(collection(db, 'profiles', uid, 'products'), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() } as ProductItem));
  } catch (err) {
    console.error('Error getting products:', err);
    return [];
  }
}

export async function getProductDoc(uid: string, productId: string): Promise<ProductItem | null> {
  try {
    const docRef = doc(db, 'profiles', uid, 'products', productId);
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      return { id: snap.id, ...snap.data() } as ProductItem;
    }
    return null;
  } catch (err) {
    console.error('Error getting product doc:', err);
    return null;
  }
}

export async function saveProduct(uid: string, product: Partial<ProductItem>): Promise<ProductItem> {
  try {
    const prodId = product.id || `prod-${Date.now()}`;
    const docRef = doc(db, 'profiles', uid, 'products', prodId);

    const dataToSave: ProductItem = {
      id: prodId,
      profileId: uid,
      name: product.name || 'Untitled Product',
      description: product.description || '',
      price: typeof product.price === 'number' ? product.price : 0,
      currency: product.currency || 'INR',
      productType: product.productType || 'Resource',
      category: product.category || '',
      imageUrl: product.imageUrl || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80',
      fileUrl: product.fileUrl || '',
      featured: product.featured !== undefined ? product.featured : false,
      active: product.active !== undefined ? product.active : true,
      viewsCount: product.viewsCount || 0,
      buyClicksCount: product.buyClicksCount || 0,
      ordersCount: product.ordersCount || 0,
      createdAt: product.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await setDoc(docRef, dataToSave);
    return dataToSave;
  } catch (err) {
    console.error('Error saving product:', err);
    throw err;
  }
}

export async function deleteProductDoc(uid: string, productId: string) {
  try {
    const docRef = doc(db, 'profiles', uid, 'products', productId);
    await deleteDoc(docRef);
  } catch (err) {
    console.error('Error deleting product:', err);
    throw err;
  }
}

// ================= ORDERS =================

export async function getOrders(uid: string): Promise<OrderItem[]> {
  try {
    const q = query(collection(db, 'profiles', uid, 'orders'), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() } as OrderItem));
  } catch (err) {
    console.error('Error getting orders:', err);
    return [];
  }
}

export async function createOrderDoc(creatorId: string, orderData: OrderItem): Promise<OrderItem> {
  try {
    const docRef = doc(db, 'profiles', creatorId, 'orders', orderData.id);

    await setDoc(docRef, orderData);

    // Increment orders count on product
    try {
      const prodRef = doc(db, 'profiles', creatorId, 'products', orderData.productId);
      await updateDoc(prodRef, {
        ordersCount: increment(orderData.quantity),
      });
    } catch (e) {
      console.warn('Could not increment product orders count:', e);
    }

    // Save or update customer record
    await saveCustomerFromOrder(creatorId, {
      name: orderData.customerName,
      whatsapp: orderData.customerWhatsapp,
      email: orderData.customerEmail,
      amount: orderData.totalAmount,
    });

    // Record order analytics event
    await recordAnalyticsEvent(creatorId, {
      eventType: 'whatsapp_order',
      targetId: orderData.productId,
      targetName: `${orderData.productName} (₹${orderData.totalAmount})`,
    });

    return orderData;
  } catch (err) {
    console.error('Error creating order doc in Firestore:', err);
    throw err;
  }
}

export async function updateOrderStatusDoc(creatorId: string, orderId: string, status: OrderItem['status']) {
  try {
    const docRef = doc(db, 'profiles', creatorId, 'orders', orderId);
    await updateDoc(docRef, {
      status,
      updatedAt: new Date().toISOString(),
    });
  } catch (err) {
    console.error('Error updating order status:', err);
    throw err;
  }
}

// ================= CUSTOMERS =================

export async function getCustomers(uid: string): Promise<CustomerItem[]> {
  try {
    const q = query(collection(db, 'profiles', uid, 'customers'), orderBy('lastOrderDate', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() } as CustomerItem));
  } catch (err) {
    console.error('Error getting customers:', err);
    return [];
  }
}

export async function saveCustomerFromOrder(creatorId: string, data: { name: string; whatsapp: string; email?: string; amount: number }) {
  try {
    const custId = `cust-${data.whatsapp.replace(/[^0-9]/g, '') || Date.now()}`;
    const docRef = doc(db, 'profiles', creatorId, 'customers', custId);
    const snap = await getDoc(docRef);

    if (snap.exists()) {
      const existing = snap.data() as CustomerItem;
      await updateDoc(docRef, {
        totalOrders: (existing.totalOrders || 1) + 1,
        totalSpent: (existing.totalSpent || 0) + data.amount,
        lastOrderDate: new Date().toISOString(),
        email: data.email || existing.email,
        name: data.name || existing.name,
      });
    } else {
      const newCust: CustomerItem = {
        id: custId,
        profileId: creatorId,
        name: data.name,
        whatsapp: data.whatsapp,
        email: data.email || '',
        totalOrders: 1,
        totalSpent: data.amount,
        lastOrderDate: new Date().toISOString(),
        createdAt: new Date().toISOString(),
      };
      await setDoc(docRef, newCust);
    }
  } catch (err) {
    console.error('Error saving customer record:', err);
  }
}

// ================= ANALYTICS =================

export async function getAnalytics(uid: string): Promise<AnalyticsEvent[]> {
  try {
    const q = query(collection(db, 'profiles', uid, 'analytics'), orderBy('timestamp', 'desc'), limit(500));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() } as AnalyticsEvent));
  } catch (err) {
    console.error('Error getting analytics:', err);
    return [];
  }
}

export async function recordAnalyticsEvent(
  creatorId: string,
  event: Partial<AnalyticsEvent> & { eventType: AnalyticsEvent['eventType'] }
) {
  try {
    const colRef = collection(db, 'profiles', creatorId, 'analytics');
    const newEvent: AnalyticsEvent = {
      id: event.id || `evt-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      profileId: event.profileId || creatorId,
      eventType: event.eventType,
      targetId: event.targetId,
      targetName: event.targetName,
      timestamp: event.timestamp || new Date().toISOString(),
      referrer: event.referrer,
      device: event.device,
    };
    await addDoc(colRef, newEvent);
  } catch (err) {
    console.error('Error recording analytics event:', err);
  }
}

// ================= ALL CREATORS FOR DISCOVER / ADMIN =================

export async function getAllPublicProfiles(): Promise<CreatorProfile[]> {
  try {
    const q = query(collection(db, 'profiles'), where('isPublic', '==', true), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as CreatorProfile);
  } catch (err) {
    console.error('Error getting all public profiles:', err);
    return [];
  }
}
