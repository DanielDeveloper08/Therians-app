import { MessageSquare } from 'lucide-react';

export function EmptyChat() {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center py-20">
            <div className="w-20 h-20 bg-nature-100 rounded-full flex items-center justify-center mb-4">
                <MessageSquare size={32} className="text-nature-400" />
            </div>
            <h3 className="font-bold text-nature-900 text-lg">Sin mensajes aún</h3>
            <p className="text-sm text-nature-500 mt-1">Sé el primero en enviar un mensaje a la manada</p>
        </div>
    );
}
