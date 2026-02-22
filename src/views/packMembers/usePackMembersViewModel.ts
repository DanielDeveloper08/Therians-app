import { useState, useEffect } from 'react';
import type { PackMember } from '@/types';
import * as api from '@/services/api';

export function usePackMembersViewModel(packId: string) {
    const [members, setMembers] = useState<PackMember[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function load() {
            try {
                const data = await api.fetchPackMembers(packId);
                setMembers(data);
            } catch (err) {
                console.error('Error fetching members:', err);
            } finally {
                setIsLoading(false);
            }
        }
        load();
    }, [packId]);

    return {
        members,
        isLoading,
    };
}
