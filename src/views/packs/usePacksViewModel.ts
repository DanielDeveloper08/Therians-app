import { useState, useCallback } from 'react';
import type { Pack } from '@/types';

export function usePacksViewModel() {
    const [invitePack, setInvitePack] = useState<Pack | null>(null);

    const handleOpenInvite = useCallback((pack: Pack) => {
        setInvitePack(pack);
    }, []);

    const handleCloseInvite = useCallback(() => {
        setInvitePack(null);
    }, []);

    return {
        invitePack,
        handleOpenInvite,
        handleCloseInvite,
    };
}
