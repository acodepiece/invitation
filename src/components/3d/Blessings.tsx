import FadeUp from './FadeUp';

interface BlessingsProps {
  ganeshMantra?: string;
  withBlessingsOf?: string;
  brideParents?: string;
  groomParents?: string;
  brideName?: string;
  groomName?: string;
  brideMother?: string;
  brideFather?: string;
}

export default function Blessings({
  ganeshMantra = "ॐ श्री गणेशाय नम",
  withBlessingsOf = "With the heavenly blessings of",
  brideParents = "Mrs. Reena & Mr. Rajiv Kapoor",
  groomParents = "Smt. Lata Devi & Sm. Kamal Kapoor",
  brideName = "Kanika",
  groomName = "Abhishek",
  brideMother = "Mrs. Shalini",
  brideFather = "Mr. Aakash Mittal"
}: BlessingsProps) {
  return (
    <section className="py-32 px-6 max-w-4xl mx-auto text-center flex flex-col items-center">
      <FadeUp>
        <h2 className="text-3xl font-serif text-stone-600 mb-12">{ganeshMantra}</h2>
      </FadeUp>

      <FadeUp delay={0.2}>
        <p className="text-lg md:text-xl uppercase tracking-widest text-stone-500 mb-8">
          {withBlessingsOf}
        </p>
        <p className="font-serif text-2xl md:text-3xl mb-4">{groomParents}</p>
        <div className="w-12 h-[1px] bg-stone-400 mx-auto my-8"></div>
        <p className="font-serif text-2xl md:text-3xl mb-16">{brideParents}</p>
      </FadeUp>

      <FadeUp delay={0.3}>
        <p className="text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
          INVITE <br/><br/>
          You to join us in the wedding celebrations of <br/>
          <span className="font-serif text-3xl block my-4">{groomName} & {brideName}</span>
          Daughter of <br/>
          {brideMother} & {brideFather}
        </p>
      </FadeUp>
    </section>
  );
}
