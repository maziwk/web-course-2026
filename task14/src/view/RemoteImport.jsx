import { memo } from 'react';

function RemoteImport({ onImport, isLoading, error }) {
  return (
    <div className="import">
      <button className="import__button" type="button" onClick={onImport} disabled={isLoading}>
        {isLoading ? 'Загрузка…' : 'Загрузить задачи с сервера'}
      </button>
      {error !== null && (
        <p className="import__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default memo(RemoteImport);
