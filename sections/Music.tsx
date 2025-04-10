import Button from "components/Button";
import { FaSpotify, FaHeadphones } from "react-icons/fa";
import { Section } from "types/Sections";
import { getSectionHeading, openURLInNewTab } from "utils";

const Music = () => (
  <div id={Section.Music} className="p-4 md:p-6">
    <div className="mb-8">
      {getSectionHeading(Section.Music)}
      <p className="text-gray-600 dark:text-gray-300 mt-2">
        Music that inspires and energizes my daily life.
      </p>
    </div>

    <div className="grid md:grid-cols-3 gap-8 md:gap-12">
      <div className="flex flex-col">
        <div className="max-w-full prose prose-sm md:prose-base prose-neutral dark:prose-invert">
          <h3 className="flex items-center gap-2 text-lg font-bold">
            <FaHeadphones className="text-orange-500" />
            My Musical Taste
          </h3>
          
          <p>
            If you&apos;ve read about my profile so far and you found it interesting, studies show that knowing what type
            of music a person listens to would say a lot about them.
          </p>

          <p>
            Also, I&apos;ve been known for my good taste in music and I&apos;ve always wanted to share the latest and
            greatest hits through an easy medium, so here&apos;s a Spotify Playlist I&apos;ve created called <span className="font-semibold text-orange-500 dark:text-orange-400">My Everyday</span>:
            A dynamic playlist of what&apos;s on my daily roster of music.
          </p>
        </div>

        <div className="mt-6">
          <Button
            icon={FaSpotify}
            className="px-6 py-2.5 bg-gradient-to-r  text-white rounded-full shadow-md hover:shadow-lg transition-all duration-300"
            onClick={() => openURLInNewTab("https://open.spotify.com/playlist/4ynog50nYPDm024X0NJ9Ho")}
          >
            Listen to My Everyday on Spotify
          </Button>
        </div>
      </div>

      <div className="col-span-2 relative overflow-hidden rounded-xl border dark:border-gray-700 shadow-sm transition-all duration-300 hover:shadow-md hover:shadow-green-200 dark:hover:shadow-green-900/30">
        <div className="aspect-w-16 aspect-h-9 md:aspect-auto md:h-full">
          <iframe
            src="https://open.spotify.com/embed/playlist/4ynog50nYPDm024X0NJ9Ho"
            width="100%"
            height="100%"
            frameBorder="0"
            allow="encrypted-media"
            className="absolute inset-0 w-full h-full"
            loading="lazy"
          />
        </div>
      </div>
    </div>

    <div className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
      <p>Music is not just entertainment; it's a reflection of personality and a source of inspiration.</p>
    </div>
  </div>
);

export default Music;
