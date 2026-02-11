import { useState, type ChangeEvent } from "react";
import Button from "../../components/Button/Button";
import Modal from "../../components/Modal/Modal";

const ChallengeThree = () => {

  const [email, setEmail] = useState<string>('');
  const [openModal, setOpenModal] = useState<boolean>(false);

  const handleInput = (e: ChangeEvent<HTMLInputElement>)=>{
    setEmail(e.target.value)
  }

  return (
    <section className="w-full h-screen bg-[#e6e9fb] flex justify-center items-center">
      <div
        className="w-[70%] h-auto
        flex flex-col justify-center items-center gap-6 
        bg-white rounded-lg shadow-md
        px-12 py-10"
      >
        <h1 className="text-4xl text-black font-semibold">
          Level Up Your Frontend Skills
        </h1>
        <h3 className="text-gray-600 text-xl text-center max-w-2xl">
          Sign up for our free newsletter to receive weekly coding challenges
          that will help you improve your frontend development skills.
        </h3>

        {/* Input + button submit */}
        <div className="flex gap-3 w-full max-w-md">
          <input
            className="flex-1 text-gray-800 
            py-2 px-4 border border-gray-300 rounded-lg 
            focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Enter your email address"
            type="email"
            onChange={handleInput}
          />
          <Button
            className="bg-indigo-600 
            hover:bg-indigo-700 
            text-white font-medium"
            onClick={() => setOpenModal(true)}
          >
            Subscribe
          </Button>
        </div>

        <div className="flex items-start gap-2 max-w-2xl mt-4">
          <input type="checkbox" className="mt-1 bg-white" />
          <p className="text-black text-sm leading-relaxed">
            By checking this box, you agree to receive our weekly newsletter
            containing coding challenges, tips, and other related content. You
            may unsubscribe from the newsletter at any time.
          </p>
        </div>
      </div>

      {/*modal */}
      <Modal
        openModal={openModal}
        setOpenModal={setOpenModal}
        title="Subscription Successful"
      >
        <div className="text-center space-y-2">
          <p className="text-lg font-medium text-green-700">
            Your subscription was successful!
          </p>
          <p className="text-gray-600">
            We’ve registered the email:{" "}
            <span className="font-semibold">{email}</span>
          </p>
        </div>
      </Modal>
    </section>
  );
};

export default ChallengeThree;
