import React, { useState, useCallback } from 'react';

const DragDropFileUpload = ({ onFileSelect }) => {
  const [dragging, setDragging] = useState(false);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      onFileSelect(files[0]);
    }
  }, [onFileSelect]);

  const handleFileChange = (e) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      onFileSelect(files[0]);
    }
  };

  return (
    <div
      className={`drag-drop-zone ${dragging ? 'dragging' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <p>Arraste e solte o arquivo PDF aqui</p>
      <p>ou</p>
      <input
        type="file"
        onChange={handleFileChange}
        accept="application/pdf"
        id="file-upload-input"
        style={{ display: 'none' }}
      />
      <label htmlFor="file-upload-input" className="file-upload-label">
        Selecione um arquivo
      </label>
    </div>
  );
};

export default DragDropFileUpload;
