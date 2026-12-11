import { useState } from 'react';
import { useAuth } from '../AuthContext';

export default function WelcomeScreen() {
  const { user, logOut, removeAccount } = useAuth();
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  return (
    <div className="flex flex-col gap-4 p-5">
      <div className="flex flex-col gap-1 rounded-[18px] bg-[#4b3fb0] p-5">
        <h1 className="text-[28px] font-extrabold text-white">Hello again</h1>
        <p className="mt-1.5 text-[15px] text-[#dcd8ff]">You are logged in as</p>
        <p className="break-all text-[18px] font-bold text-white">{user}</p>
      </div>

      <section className="flex flex-col gap-2.5 rounded-[16px] bg-white p-4">
        <h2 className="text-[17px] font-bold text-[#24223a]">What is stored here</h2>
        <p className="text-[15px] leading-[22px] text-[#4a4760]">
          Your email address, a salt (16 random bytes) and the hash of your password, in browser
          storage. Never the password itself, so nobody can read it back, not even this app.
        </p>
      </section>

      <button
        type="button"
        onClick={logOut}
        className="flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-[12px] border border-[#4b3fb0] bg-white px-4 text-[16px] font-bold text-[#4b3fb0] transition-opacity hover:bg-[#f8f7fc] active:opacity-70"
      >
        Log out
      </button>

      <button
        type="button"
        onClick={() => setConfirmingDelete(true)}
        className="flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-[12px] bg-[#b3261e] px-4 text-[16px] font-bold text-white transition-opacity hover:opacity-95 active:opacity-70"
      >
        Delete account
      </button>

      {confirmingDelete ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-5"
        >
          <div className="w-full max-w-[360px] rounded-[18px] bg-white p-5 shadow-xl">
            <h3 id="delete-dialog-title" className="text-[18px] font-bold text-[#24223a]">
              Delete your account?
            </h3>
            <p className="mt-2 text-[15px] leading-[22px] text-[#4a4760]">
              This deletes your account from this browser. It cannot be undone, but you can sign up
              again.
            </p>
            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmingDelete(false)}
                className="min-h-[42px] cursor-pointer rounded-[10px] border border-[#c9c6dc] bg-white px-4 text-[15px] font-semibold text-[#24223a] hover:bg-[#f3f2f9]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmingDelete(false);
                  void removeAccount();
                }}
                className="min-h-[42px] cursor-pointer rounded-[10px] bg-[#b3261e] px-4 text-[15px] font-bold text-white hover:opacity-95"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
