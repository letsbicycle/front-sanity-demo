import Image from "next/image";
import { getHomePage, getSiteSettings } from "@/sanity/lib/data";
import * as componentModules from "@/components/modules";
import { mapContentToComponents } from "@/lib/mapContentToComponents";
import Container from "@/components/global/Container";

export default async function Home() {
  // Fetch data using the organized queries
  const [homePage, siteSettings] = await Promise.all([
    getHomePage(),
    getSiteSettings()
  ]);

  const { content } = homePage;

  const Components = mapContentToComponents(content, componentModules);
  return (
    <div>
      <main className= "">
        <Container>

        {Components}
        </Container>
      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        
      </footer>
    </div>
  );
}
