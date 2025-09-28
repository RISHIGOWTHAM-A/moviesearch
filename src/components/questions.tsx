import React from "react";

function Questions() {
  const faqData = [
    {
      question: "What is Netflix?",
      answer:
        "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more – on thousands of internet-connected devices.\n\nYou can watch as much as you want, whenever you want, without a single ad – all for one low monthly price. There's always something new to discover, and new TV shows and movies are added every week!",
    },
    {
      question: "How much does Netflix cost?",
      answer:
        "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from ₹149 to ₹649 a month. No extra costs, no contracts.",
    },
    {
      question: "Where can I watch?",
      answer:
        "Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app, including smart TVs, smartphones, tablets, streaming media players and game consoles.\n\nYou can also download your favourite shows with the iOS or Android app. Use downloads to watch while you're on the go and without an internet connection. Take Netflix with you anywhere.",
    },
    {
      question: "How do I cancel?",
      answer:
        "Netflix is flexible. There are no annoying contracts and no commitments. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime.",
    },
    {
      question: "What can I watch on Netflix?",
      answer:
        "Netflix has an extensive library of feature films, documentaries, TV shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want.",
    },
    {
      question: "Is Netflix good for kids?",
      answer:
        "The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and films in their own space.\n\nKids profiles come with PIN-protected parental controls that let you restrict the maturity rating of content kids can watch and block specific titles you don't want kids to see.",
    },
  ];

  const [openIndex, setOpenIndex] = React.useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-black text-white px-3 py-6 md:px-3 lg:px-3">
      <div className="max-w-full md:max-w-[815px] lg:max-w-[1000px] xl:max-w-[1200px] mx-auto">
        {/* Header */}
        <h2 className="text-center text-3xl md:text-5xl font-bold mb-10">
          Frequently Asked Questions
        </h2>

        {/* FAQ Items */}
        <div className="space-y-3">
          {faqData.map((item, index) => (
            <div key={index} className="w-full">
              <button
                onClick={() => toggleAccordion(index)}
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
                className={`w-full flex justify-between items-center bg-[#303030] text-left px-6 py-5 cursor-pointer transition-colors duration-200 ${
                  openIndex === index ? "bg-[#444]" : "hover:bg-[#444]"
                } 
                text-lg md:text-2xl lg:text-3xl`}
              >
                {item.question}
                <span className="ml-4 flex-shrink-0">
                  {openIndex === index ? (
                    // Cross icon when open
                    <svg
                      viewBox="0 0 24 24"
                      className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12"
                      fill="currentColor"
                    >
                      <path d="M18.3 5.71a1 1 0 0 0-1.41 0L12 10.59 7.11 5.7a1 1 0 0 0-1.41 1.42L10.59 12l-4.89 4.89a1 1 0 1 0 1.41 1.41L12 13.41l4.89 4.89a1 1 0 0 0 1.41-1.41L13.41 12l4.89-4.89a1 1 0 0 0 0-1.4z" />
                    </svg>
                  ) : (
                    // Plus icon when closed
                    <svg
                      viewBox="0 0 24 24"
                      className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M11 11V2h2v9h9v2h-9v9h-2v-9H2v-2h9z"
                      />
                    </svg>
                  )}
                </span>
              </button>

              {/* Answer */}
              <div
                id={`faq-answer-${index}`}
                className={`overflow-hidden bg-[#303030] transition-all duration-300 ease-in-out ${
                  openIndex === index
                    ? "max-h-[600px] opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-6 py-5 text-base md:text-lg lg:text-xl text-gray-300 space-y-4">
                  {item.answer.split("\n\n").map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Questions;