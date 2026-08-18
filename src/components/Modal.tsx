import { useNavigate } from 'react-router-dom';
import classes from './Modal.module.css';

function Modal({ children }: { children: React.ReactNode; }) {
    const navigate = useNavigate();
    const onClose = () => {
        navigate('/');
    }
    return (
        <>
            <div className={classes.backdrop} onClick={onClose}/>
            <dialog className={classes.modal} open>
                {children}
            </dialog>
        </>
    )
}

export default Modal;