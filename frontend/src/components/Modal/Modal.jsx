import { X } from 'lucide-react';
import './Modal.css';

function Modal({ titulo, children, fechar }) {

    return (
        <div className="modal-overlay">

            <div
                className="modal-container"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-titulo"
            >

                <div className="modal-header">

                    <h2 id="modal-titulo">{titulo}</h2>

                    <button
                        type="button"
                        className="modal-close"
                        onClick={fechar}
                        aria-label="Fechar"
                    >
                        <X size={22} />
                    </button>

                </div>

                <div className="modal-content">
                    {children}
                </div>

            </div>

        </div>
    );
}

export default Modal;