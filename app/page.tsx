import { Hero } from '@/components/sections/hero';
import { About } from '@/components/sections/about';
import { Services } from '@/components/sections/services';
import { Modalities } from '@/components/sections/modalities';
import { Stats } from '@/components/sections/stats';
import { Coverage } from '@/components/sections/coverage';
import { CargoRules } from '@/components/sections/cargo-rules';
import { Compliance } from '@/components/sections/compliance';
import { Process } from '@/components/sections/process';
import { Faq } from '@/components/sections/faq';
import { Contact } from '@/components/sections/contact';

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Modalities />
      <Stats />
      <Coverage />
      <CargoRules />
      <Compliance />
      <Process />
      <Faq />
      <Contact />
    </>
  );
}
