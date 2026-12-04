import { FacebookIcon, InstagramIcon, LinkedinIcon, YoutubeIcon } from "./SocialIcons";
import { site } from "@/content/site";

type Social = {
  linkedin: string;
  instagram: string;
  facebook: string;
  youtube: string;
};

/** Social profiles shown in the header utility bar and the footer. */
export function buildSocialLinks(social: Social = site.social) {
  return [
    { label: "LinkedIn", href: social.linkedin, Icon: LinkedinIcon },
    { label: "Instagram", href: social.instagram, Icon: InstagramIcon },
    { label: "Facebook", href: social.facebook, Icon: FacebookIcon },
    { label: "YouTube", href: social.youtube, Icon: YoutubeIcon },
  ];
}

/** @deprecated Prefer buildSocialLinks(cmsSite.social) so CMS updates apply. */
export const socialLinks = buildSocialLinks();
