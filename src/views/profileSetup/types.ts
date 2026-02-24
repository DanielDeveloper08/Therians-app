export interface TraitData {
    name: string;
    color: string;
    icon: string;
}

export interface ProfileSetupData {
    avatar: string;
    theriotype: string;
    bio: string;
    location: string;
    traits: TraitData[];
}

export interface ProfileSetupViewProps {
    username: string;
    onComplete: (data: ProfileSetupData) => void;
    onSkip: () => void;
}

export type SetupStep = 'welcome' | 'avatar' | 'theriotype' | 'traits' | 'bio' | 'location' | 'complete';

export const SETUP_STEPS: SetupStep[] = ['welcome', 'avatar', 'theriotype', 'traits', 'bio', 'location', 'complete'];

export const THERIOTYPE_OPTIONS = [
    { label: 'Lobo', emoji: '🐺', value: 'Lobo (Canis lupus)' },
    { label: 'Pantera', emoji: '🐆', value: 'Pantera Negra (Panthera pardus)' },
    { label: 'Águila', emoji: '🦅', value: 'Águila Real (Aquila chrysaetos)' },
    { label: 'Zorro', emoji: '🦊', value: 'Zorro Rojo (Vulpes vulpes)' },
    { label: 'Oso', emoji: '🐻', value: 'Oso Pardo (Ursus arctos)' },
    { label: 'Ciervo', emoji: '🦌', value: 'Ciervo (Cervus elaphus)' },
    { label: 'Serpiente', emoji: '🐍', value: 'Serpiente (Serpentes)' },
    { label: 'Cuervo', emoji: '🐦‍⬛', value: 'Cuervo (Corvus corax)' },
    { label: 'Dragón', emoji: '🐉', value: 'Dragón (Mythical)' },
    { label: 'Fénix', emoji: '🔥', value: 'Fénix (Mythical)' },
    { label: 'Tigre', emoji: '🐯', value: 'Tigre (Panthera tigris)' },
    { label: 'Delfín', emoji: '🐬', value: 'Delfín (Delphinus delphis)' },
];
