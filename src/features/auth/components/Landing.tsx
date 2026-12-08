import family from "@assets/images/family.svg";
import logo from "@assets/images/logo.svg";
import { LOGIN } from "@auth/copy/login.ts";
import { SIGN_UP } from "@auth/copy/signUp.ts";
import PrimaryButton from "@components/buttons/PrimaryButton.tsx";
import SecondaryButton from "@components/buttons/SecondaryButton.tsx";
import Modal from "@components/Modal.tsx";
import { APP_NAME, SLOGAN } from "@copy/general.ts";
import { useState } from "react";
import { useNavigate } from "react-router";

const Landing = () => {
  const navigate = useNavigate();

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  return (
    <>
      <button onClick={() => setShowDeleteModal(true)}>Delete user</button>

      <Modal title="Test modal" open={showDeleteModal} onClose={() => setShowDeleteModal(false)}>
        <p>Are you sure you want to delete this user?</p>

        <button onClick={() => setShowDeleteModal(false)}>Cancel</button>

        <button
          onClick={() => {
            setShowDeleteModal(false);
          }}
        >
          Confirm
        </button>
      </Modal>

      <main className="flex h-full justify-center">
        <div className="hidden lg:flex lg:flex-3 lg:items-center lg:justify-end lg:pr-[20vw]">
          <img src={family} alt="family" className="lg:h-1/2" />
        </div>
        <div className="flex items-center lg:flex-2">
          <div className="flex flex-col items-center gap-5">
            <img src={logo} alt="logo" className="h-40" />
            <div className="flex flex-col items-center">
              <p className="text-primary-text text-3xl font-medium">{APP_NAME}</p>
              <p className="text-tertiary-text text-base italic">{SLOGAN}</p>
            </div>
            <div className="flex w-full flex-col gap-3">
              <PrimaryButton
                text={SIGN_UP}
                onClick={(): void => {
                  navigate("/sign-up");
                }}
              />
              <SecondaryButton
                text={LOGIN}
                onClick={(): void => {
                  navigate("/login");
                }}
              />
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Landing;
