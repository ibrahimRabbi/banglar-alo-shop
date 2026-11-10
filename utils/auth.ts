import { createLocalStore } from './Localstore';
import { showToast } from './Toast';
import { closePanel } from './Uipanal';

// Age-r moto raw email string-i rakha hoyeche ('bait_user_email'), tai purono login nosto hobe na.
export const authStore = createLocalStore<string | null>('bait_user_email', null, {
    parse: (r) => r,
    stringify: (v) => v as string,
});

export const loginUser = (email: string) => {
    authStore.set(email);
    showToast(`Signed in as ${email}`, 'success');
    closePanel('signin');
};

export const logoutUser = () => {
    authStore.set(null);
    showToast('Signed out.', 'info');
};