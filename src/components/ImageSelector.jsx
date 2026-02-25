import React, { useState } from 'react';
import { uploadImage } from '../services/cloudinaryService';

const ImageSelector = ({ onSuccess, onCancel }) => {
  const [comment, setComment] = useState('');
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [secureUrl, setSecureUrl] = useState(null); // Aquí se guarda la URL de Cloudinary para futura inserción en BD
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    setError(null);
    const selectedFile = e.target.files[0];
    
    if (!selectedFile) {
      setFile(null);
      setPreviewUrl(null);
      return;
    }

    // Validación de formato
    const validTypes = ['image/jpeg', 'image/png', 'image/jpg'];
    if (!validTypes.includes(selectedFile.type)) {
      setError('Formato no válido. Solo se permiten archivos JPG y PNG.');
      setFile(null);
      setPreviewUrl(null);
      return;
    }

    // Validación de tamaño (10MB = 10 * 1024 * 1024 bytes)
    if (selectedFile.size > 10 * 1024 * 1024) {
      setError('El archivo es demasiado grande. El límite es 10MB.');
      setFile(null);
      setPreviewUrl(null);
      return;
    } 

    setFile(selectedFile);
    
    // Crear la vista previa local
    const objectUrl = URL.createObjectURL(selectedFile);
    setPreviewUrl(objectUrl);
  };

  const handleSave = async () => {
    if (!file) return;

    setLoading(true);
    setError(null);

    try {
      const uploadedUrl = await uploadImage(file);
      setSecureUrl(uploadedUrl); // Guardamos la URL segura en el estado
      setPreviewUrl(uploadedUrl); // Reemplaza la vista previa local por la de Cloudinary
      if (onSuccess) {
        onSuccess({ imageUrl: uploadedUrl, comment });
      }
    } catch (err) {
      console.error(err);
      setError('Hubo un problema al subir la imagen. Por favor, inténtalo de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="image-selector-container" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '400px', margin: '0 auto' }}>
      
      <div className="input-group">
        <label htmlFor="comment" style={{ display: 'block', marginBottom: '0.5rem' }}>Comentario del post:</label>
        <input 
          type="text" 
          id="comment" 
          value={comment} 
          onChange={(e) => setComment(e.target.value)} 
          placeholder="Escribe un comentario..."
          style={{ width: '100%', padding: '0.5rem', boxSizing: 'border-box' }}
        />
      </div>

      <div className="input-group">
        <label htmlFor="image-upload" style={{ display: 'block', marginBottom: '0.5rem' }}>Seleccionar imagen (JPG/PNG, máx 10MB):</label>
        <input 
          type="file" 
          id="image-upload"
          accept="image/jpeg, image/png, image/jpg" 
          onChange={handleFileChange} 

        />
      </div>

      {error && <div style={{ color: 'red', fontSize: '0.9rem' }}>{error}</div>}

      {previewUrl && (
        <div className="preview-container" style={{ marginTop: '1rem', border: '1px solid #ccc', padding: '0.5rem', borderRadius: '4px' }}>
          <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', color: '#666' }}>Vista previa:</p>
          <img 
            src={previewUrl} 
            alt="Vista previa" 
            style={{ width: '100%', maxHeight: '300px', objectFit: 'cover', borderRadius: '4px' }} 
          />
        </div>
      )}

      <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
        {onCancel && (
          <button 
            onClick={onCancel}
            disabled={loading}
            style={{
              flex: 1,
              padding: '0.75rem',
              backgroundColor: '#f3f4f6',
              color: '#374151',
              border: 'none',
              borderRadius: '4px',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontWeight: 'bold'
            }}
          >
            Cancelar
          </button>
        )}
        <button 
          onClick={handleSave} 
          disabled={!file || loading || secureUrl}
          style={{
            flex: 1,
            padding: '0.75rem',
            backgroundColor: (!file || loading || secureUrl) ? '#ccc' : '#007BFF',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: (!file || loading || secureUrl) ? 'not-allowed' : 'pointer',
            fontWeight: 'bold'
          }}
        >
          {loading ? 'Subiendo...' : secureUrl ? '¡Guardado!' : 'Compartir Post'}
        </button>
      </div>

      {secureUrl && (
        <div style={{ color: 'green', fontSize: '0.9rem', marginTop: '0.5rem', textAlign: 'center' }}>
          ¡Post publicado exitosamente!
        </div>
      )}
      
    </div>
  );
};

export default ImageSelector;
