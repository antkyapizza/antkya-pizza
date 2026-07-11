/**
 * Image Configuration
 * 
 * Update paths here to easily change images across the site.
 * Place new images in /public/images/ folder
 */

export const IMAGES = {
  // Hero section - featured image
  hero: '/images/pizza-hero.jpg',
  
  // Logo
  logo: '/images/logo.png',
  
  // Restaurant images
  restaurant: '/images/restaurant.jpg',
  
  // Menu
  menu: '/images/menu.jpg',
  
  // Gallery images
  gallery: {
    img1: '/images/gallery-1.jpg',
    img2: '/images/gallery-2.jpg',
    img3: '/images/gallery-3.jpg',
    img4: '/images/gallery-4.jpg',
  },
  
  // Social/testimonial images
  testimonial1: '/images/testimonial-1.jpg',
  testimonial2: '/images/testimonial-2.jpg',
};

export type ImageKey = keyof typeof IMAGES;
