import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { FaXmark } from 'react-icons/fa6';

const Certificate = ({ image, title }) => {
    const { t } = useTranslation();
    const dialogRef = useRef(null);
    const alt = t('education.certificateAlt', { title });

    const closeOnBackdrop = (event) => {
        if (event.target === dialogRef.current) dialogRef.current.close();
    };

    return (
        <>
            <button
                type="button"
                aria-label={t('education.enlarge', { title })}
                onClick={() => dialogRef.current.showModal()}
                className="block w-full cursor-zoom-in overflow-hidden rounded-xl border border-line transition-colors hover:border-sky"
            >
                <img src={image} alt={alt} width="1280" height="905" loading="lazy" className="h-auto w-full" />
            </button>

            <dialog
                ref={dialogRef}
                aria-label={alt}
                onClick={closeOnBackdrop}
                className="m-auto w-[min(94vw,calc(88svh*1.414))] max-w-none overflow-visible bg-transparent backdrop:bg-black/80"
            >
                <img src={image} alt={alt} width="1280" height="905" loading="lazy" className="h-auto w-full rounded-xl" />
                <button
                    type="button"
                    aria-label={t('education.close')}
                    onClick={() => dialogRef.current.close()}
                    className="absolute -top-3 -right-2 cursor-pointer rounded-full bg-white p-2.5 text-xl text-night"
                >
                    <FaXmark aria-hidden="true" />
                </button>
            </dialog>
        </>
    );
};

export default Certificate;
