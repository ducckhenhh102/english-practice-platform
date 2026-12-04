export const isAdmin = (user) => user?.role === 'ADMIN';
export const isStaff = (user) => user?.role === 'ADMIN';
export const hasPremium = (user) => Boolean(user?.isPremium);
