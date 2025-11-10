"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import TextAbout from '@/components/sections/about/TextAbout';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import BlogCardOne from '@/components/sections/blog/BlogCardOne';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Award, BookOpen, Camera, Heart, Mail, Star } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
      contentWidth="large"
      sizing="small"
      background="plain"
      cardStyle="layered-gradient"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="solid"
      showBlurBottom={false}
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          navItems={[
            { name: "Gallery", id: "hero" },
            { name: "Frames", id: "products" },
            { name: "Features", id: "features" },
            { name: "About", id: "about" },
            { name: "Blog", id: "blog" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="PhotoFrame Studio"
          button={{
            text: "Shop Now",
            href: "products"
          }}
        />
      </div>
      
      <div id="hero" data-section="hero">
        <HeroBillboardScroll
          title="Your Photography, Beautifully Framed"
          description="Transform your favorite memories into stunning wall art with our premium photo framing service. Professional quality prints in custom frames delivered to your door."
          tag="Photo Gallery"
          tagIcon={Camera}
          imageSrc="https://pixabay.com/get/g05b4b824630627db707707f628264f8e6bcebaacc82ab4356ead3e42574cc94beb90401fb2b21e9079042094bd8b2da50308629fc965d43aa7058f3b9646f322_1280.jpg"
          imageAlt="Professional photography equipment"
          buttons={[
            { text: "Browse Gallery", href: "gallery" },
            { text: "Shop Frames", href: "products" }
          ]}
        />
      </div>
      
      <div id="products" data-section="products">
        <ProductCardTwo
          title="Premium Photo Frames"
          description="Choose from our curated collection of high-quality frames in various sizes and styles"
          tag="Best Sellers"
          tagIcon={Award}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          products={[
            {
              id: "1",
              brand: "Studio Elite",
              name: "Classic Wooden Frame",
              price: "$45.00",
              rating: 5,
              reviewCount: "2.1k",
              imageSrc: "https://pixabay.com/get/g4174065e2b6baede6ce9c49e8410f0133170175feaac410871f6a877024e0799282728dd9dce4282c11b7f03bc62109bd940b3a1db1cffa8b44669179082aac3_1280.jpg",
              imageAlt: "Elegant wooden photo frame"
            },
            {
              id: "2",
              brand: "ModernArt",
              name: "Sleek Metal Frame",
              price: "$38.00",
              rating: 5,
              reviewCount: "1.8k",
              imageSrc: "https://pixabay.com/get/gc0b7ca56b8e46f1ffe036cc927faf6ce583873e7229d94e98a379270c48b7ab649dcbc14a0546abb64b44fe2a0ebdc2f8552c013cd381cd5e2e775778af41115_1280.jpg",
              imageAlt: "Metal silver photo frame"
            },
            {
              id: "3",
              brand: "Vintage Co",
              name: "Ornate Gold Frame",
              price: "$65.00",
              rating: 4,
              reviewCount: "956",
              imageSrc: "https://pixabay.com/get/g5832de4eb7b132645273810f03e2f3de5c0f9ee8448789471fd0f145a2075807b288e2c2ff85b7d8bc090b086e495b619712e5ed222bd2a2a4385b3fdc34346c_1280.png",
              imageAlt: "Vintage gold photo frame"
            },
            {
              id: "4",
              brand: "Minimal",
              name: "Clean White Frame",
              price: "$28.00",
              rating: 5,
              reviewCount: "3.2k",
              imageSrc: "https://pixabay.com/get/g9f47576ba6183f48f13c47a52805910c2581795623247016c9da655d3da271d9effb51843f44ec19966bfe25f31e6f481387a8fad15a63c27f08bd281d75e35e_1280.jpg",
              imageAlt: "Minimalist white photo frame"
            }
          ]}
          buttons={[
            { text: "View All Frames", href: "shop" }
          ]}
        />
      </div>
      
      <div id="features" data-section="features">
        <FeatureCardSeven
          title="Professional Quality Service"
          description="From printing to framing to delivery, we handle every step with care and precision"
          tag="Why Choose Us"
          tagIcon={Star}
          textboxLayout="default"
          animationType="blur-reveal"
          features={[
            {
              id: 1,
              title: "Premium Photo Printing",
              description: "Museum-quality archival prints using professional-grade papers and inks for vibrant, long-lasting colors that won't fade over time.",
              imageSrc: "https://pixabay.com/get/ga62371d88dd18b8480ad34e4bcead162c5ddaec8b961f6a50c21fd378078b4c13096f5f5130b4d9bebf6266964a26a195bf9ead7bc2fc49a6bba0f2f204b0885_1280.jpg",
              imageAlt: "High quality photo printing"
            },
            {
              id: 2,
              title: "Expert Custom Framing",
              description: "Hand-crafted frames made by skilled artisans using premium materials. Choose from hundreds of frame styles, mats, and mounting options.",
              imageSrc: "https://pixabay.com/get/g05b6469b472e23681460f9fc9ebbc99731d459f4def38026843a44fa3154de8c39b3fe58503f6aa8782e42d1f2abc69b7a680511c71d01ed2d8bd88d03955c85_1280.jpg",
              imageAlt: "Custom picture framing"
            },
            {
              id: 3,
              title: "Fast & Secure Delivery",
              description: "Your framed photos are carefully packaged and shipped with tracking. Free delivery on orders over $100, with 5-7 business day turnaround.",
              imageSrc: "https://pixabay.com/get/g18e8ae3e25469305b5b2db706752b867dba989ac63038a1bd5a32e7a84b4c5bbe10e8b28c7e889257d0bebcc7d215356d27e9390b6d1f996da2743cb5523c66d_1280.jpg",
              imageAlt: "Package delivery service"
            }
          ]}
        />
      </div>
      
      <div id="about" data-section="about">
        <TextAbout
          title="We believe every photograph tells a story worth preserving. Our passion is helping you showcase your most cherished memories in beautiful, handcrafted frames that stand the test of time."
          buttons={[
            { text: "Learn More", href: "about-us" },
            { text: "Contact Us", href: "contact" }
          ]}
        />
      </div>
      
      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="What Our Customers Say"
          description="Read reviews from photographers and art enthusiasts who love our framing service"
          tag="Customer Stories"
          tagIcon={Heart}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          testimonials={[
            {
              id: "1",
              name: "Sarah Johnson",
              role: "Professional Photographer",
              company: "Johnson Studios",
              rating: 5,
              imageSrc: "https://pixabay.com/get/gdd2d89bfff039e636aab99182ac0b43607d89efd2b1a9a124114ca5967b0d74348f8f7a4bdc45ca07fc5727d2d38569b8efa0fcd22f612c27cf2f2a517703afb_1280.jpg",
              imageAlt: "Portrait of Sarah Johnson"
            },
            {
              id: "2",
              name: "Michael Chen",
              role: "Art Collector",
              company: "Chen Gallery",
              rating: 5,
              imageSrc: "https://pixabay.com/get/g588f61f5dbda1734640d0a15ac518fd7813c611524050ec313493db5aac48934bfcb3143507e8afe9a3dbeda48bb3ad935c5165de00864ac56861abeee542e13_1280.jpg",
              imageAlt: "Portrait of Michael Chen"
            },
            {
              id: "3",
              name: "Emily & David Rodriguez",
              role: "Wedding Clients",
              company: "Rodriguez Family",
              rating: 5,
              imageSrc: "https://pixabay.com/get/g5f31176d807b8a4cdac54b3b06f831a50f5f9b1a0d85c109bc56814cd7b90e0056f06793ad8d8a8e34a081e7eb218f137d74c7eb86bdea9369141238973c3f0b_1280.jpg",
              imageAlt: "Portrait of Emily and David Rodriguez"
            },
            {
              id: "4",
              name: "Lisa Thompson",
              role: "Interior Designer",
              company: "Thompson Design Co",
              rating: 5,
              imageSrc: "https://pixabay.com/get/g2e0ea0d121170b1fc4a778246d074fd8cef26080e4272431f1de61f99df067ee9badc6e3d19863410bbab8d7e475d7eb57c404f2996685f2cdf63e9f2cbb4d1d_1280.jpg",
              imageAlt: "Portrait of Lisa Thompson"
            }
          ]}
        />
      </div>
      
      <div id="blog" data-section="blog">
        <BlogCardOne
          title="Photography Tips & Guides"
          description="Expert advice on photography techniques, framing tips, and displaying your artwork"
          tag="Latest Articles"
          tagIcon={BookOpen}
          textboxLayout="default"
          animationType="slide-up"
          blogs={[
            {
              id: "1",
              category: "Photography",
              title: "10 Tips for Better Portrait Photography",
              excerpt: "Master the art of portrait photography with these professional techniques for capturing stunning images.",
              imageSrc: "https://pixabay.com/get/gb590e0146969865cb0a05e32198416c9705eb1de15e6b3c7118557be7671fefe3e6ac08e5a14e6b234aedd3a0158e82fb28b3aa81193231a00fb380ef109fd8b_1280.jpg",
              imageAlt: "Photography tips tutorial",
              authorName: "Alex Photography",
              authorAvatar: "https://pixabay.com/get/gdd2d89bfff039e636aab99182ac0b43607d89efd2b1a9a124114ca5967b0d74348f8f7a4bdc45ca07fc5727d2d38569b8efa0fcd22f612c27cf2f2a517703afb_1280.jpg",
              date: "15 Dec 2024"
            },
            {
              id: "2",
              category: "Framing",
              title: "How to Choose the Perfect Frame",
              excerpt: "A comprehensive guide to selecting frames that complement your photos and interior design.",
              imageSrc: "https://pixabay.com/get/g9e1824426b1e12da28d67389808aed3655f5534ac93458ca91a6d263a27f1240a157eaf233a184650ff20ed992975a45d25debbac3ad7feaee303e971a4252c2_1280.jpg",
              imageAlt: "Photo frame selection guide",
              authorName: "Maria Design",
              authorAvatar: "https://pixabay.com/get/g2e0ea0d121170b1fc4a778246d074fd8cef26080e4272431f1de61f99df067ee9badc6e3d19863410bbab8d7e475d7eb57c404f2996685f2cdf63e9f2cbb4d1d_1280.jpg",
              date: "10 Dec 2024"
            },
            {
              id: "3",
              category: "Printing",
              title: "Understanding Photo Print Quality",
              excerpt: "Learn about different printing materials and techniques to ensure your photos look their best.",
              imageSrc: "https://pixabay.com/get/gf45a5505457fbd503856fe82da2355e186e1e8da0b41f870efca8b436389386ba3f60c6856bbc7d6384a041a19675f7eb55815ae5683fe79b029c82d6f9a4b8e_1280.jpg",
              imageAlt: "Photo printing quality guide",
              authorName: "Print Expert",
              authorAvatar: "https://pixabay.com/get/g588f61f5dbda1734640d0a15ac518fd7813c611524050ec313493db5aac48934bfcb3143507e8afe9a3dbeda48bb3ad935c5165de00864ac56861abeee542e13_1280.jpg",
              date: "5 Dec 2024"
            }
          ]}
          buttons={[
            { text: "View All Articles", href: "blog" }
          ]}
        />
      </div>
      
      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Get Updates"
          tagIcon={Mail}
          title="Stay Connected with PhotoFrame Studio"
          description="Subscribe to our newsletter for photography tips, new frame collections, and exclusive discounts on professional framing services."
          inputPlaceholder="Enter your email address"
          buttonText="Subscribe"
          termsText="By subscribing, you agree to receive marketing emails from PhotoFrame Studio. You can unsubscribe at any time."
        />
      </div>
      
      <div id="footer" data-section="footer">
        <FooterBase
          brandName="PhotoFrame Studio"
          copyrightText="© 2025 | PhotoFrame Studio"
          columns={[
            {
              title: "Services",
              items: [
                { label: "Photo Printing", href: "printing" },
                { label: "Custom Framing", href: "framing" },
                { label: "Canvas Prints", href: "canvas" },
                { label: "Gift Certificates", href: "gifts" }
              ]
            },
            {
              title: "Support",
              items: [
                { label: "Size Guide", href: "sizing" },
                { label: "Shipping Info", href: "shipping" },
                { label: "Returns", href: "returns" },
                { label: "FAQ", href: "faq" }
              ]
            },
            {
              title: "Company",
              items: [
                { label: "About Us", href: "about" },
                { label: "Contact", href: "contact" },
                { label: "Careers", href: "careers" },
                { label: "Reviews", href: "testimonials" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}