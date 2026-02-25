import React from 'react';
import ImageSelector from '@/components/ImageSelector';

interface CreatePostViewProps {
    onPostCreated: (data: { imageUrl: string; comment: string }) => void;
    onCancel: () => void;
    isDesktop: boolean;
}

export function CreatePostView({ onPostCreated, onCancel, isDesktop }: CreatePostViewProps) {
    return (
        <div className={`max-w-2xl mx-auto space-y-6 ${isDesktop ? 'px-0' : 'px-4'}`}>
            <div className="bg-white rounded-2xl shadow-sm border border-nature-100 p-6">
                <h2 className="text-2xl font-bold text-nature-900 mb-6 text-center">Crear Nuevo Post</h2>
                <p className="text-nature-600 text-center mb-8">
                    Comparte un momento con la manada. Sube una imagen y añade un comentario.
                </p>
                <ImageSelector onSuccess={onPostCreated} onCancel={onCancel} />
            </div>
        </div>
    );
}
