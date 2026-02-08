import { useState } from "react";
import { NUMBER_OF_STARS } from "../../constants/constants";
import Star from "./components/Start";

const ChallengeOne = () => {
  const [rating, setRating] = useState<number>(0);

  return (
    <div 
      className="w-full h-screen 
      flex items-center justify-center 
      bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 font-sans"
    >
      <section
        className="w-full max-w-lg h-auto 
        flex flex-col justify-center items-center 
        rounded-3xl bg-white text-gray-800
        p-10 shadow-2xl transition-transform duration-300 hover:scale-105"
      >
        <h1 className="text-center text-3xl font-bold mb-6 text-indigo-600">
          ¿Cuántas estrellas le darías a tu editor de código online?
        </h1>

        {/* Container for the star rating */}
        <div className="flex gap-3">
          {[...Array(NUMBER_OF_STARS)].map((_, index) => {
            const starValue = index + 1;
            return (
              <Star
                key={starValue}
                filled={starValue <= rating}
                onClick={() => setRating(starValue)}
              />
            );
          })}
        </div>

        <p className="text-center text-md mt-6 text-gray-600 leading-relaxed">
          {rating === 0
            ? "Tu opinión nos ayuda a mejorar."
            : rating < NUMBER_OF_STARS
            ? "Gracias por tu feedback. Queremos saber más sobre cómo mejorar tu experiencia."
            : "¡Genial! Nos alegra que tu experiencia haya sido perfecta."}
        </p>
      </section>
    </div>
  );
};

export default ChallengeOne;
