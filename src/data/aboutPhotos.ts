export type AboutPhoto = {
    src: string;
    // Describes the photo for screen readers and when it can't load
    alt: string;
    // Short text under the photo (optional)
    caption?: string;
};

// Photos for the About section, shown as a stack (first = on top).
// To add more: put the image in public/about/ and add a line here.
// Before adding: remove location data (GPS) from the photo, and no other
// people's faces without their consent.
export const aboutPhotos: AboutPhoto[] = [
    {
        src: "/profile.jpeg",
        alt: "Portrait of Sertan Erdogan",
    },
];
