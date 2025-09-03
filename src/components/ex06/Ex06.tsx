import { useState } from 'react';

function Ex06() {
  const [show, setShow] = useState(false);

  return (
    <div>
      <button onClick={() => setShow(true)}>Hien thi</button>
      {show ? (
        <div className="modal">
          <div className="modal-body">
            Modal
            <button onClick={() => setShow(false)}>Close</button>
          </div>
        </div>
      ) : (
        ''
      )}
    </div>
  );
}

export default Ex06;
