import { Footer } from "@/components/shared/Footer";
import { Navbar } from "@/components/shared/Navbar";
import { PageIntro } from "@/components/shared/PageIntro";
import { ContactPageClient } from "@/components/pages/ContactPageClient";
import { STUDENTS_IMAGE_URL } from "@/lib/utils";

export default function ContactUsPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageIntro
          eyebrow="Contact Us"
          title="Get In Touch"
          subtitle="Reach the school for admissions, campus visits, or general enquiries."
          image={STUDENTS_IMAGE_URL}
          imageAlt="Students of Christina Memorial School"
        />
        <ContactPageClient />
      </main>
      <Footer />
    </>
  );
}
