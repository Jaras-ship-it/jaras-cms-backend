import type { Schema, Struct } from '@strapi/strapi';

export interface ComponentsCta extends Struct.ComponentSchema {
  collectionName: 'components_components_ctas';
  info: {
    displayName: 'Link';
  };
  attributes: {
    isExternal: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    title: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface LayoutAdsBanner extends Struct.ComponentSchema {
  collectionName: 'components_layout_ads_banners';
  info: {
    displayName: 'silder';
  };
  attributes: {
    banners: Schema.Attribute.Relation<'oneToMany', 'api::banner.banner'>;
    name: Schema.Attribute.String;
  };
}

export interface LayoutCategoriesSection extends Struct.ComponentSchema {
  collectionName: 'components_layout_categories_sections';
  info: {
    displayName: 'categoriesSection';
  };
  attributes: {
    categories: Schema.Attribute.Relation<
      'oneToMany',
      'api::category.category'
    >;
    sectionTitle: Schema.Attribute.String;
  };
}

export interface LayoutFooter extends Struct.ComponentSchema {
  collectionName: 'components_layout_footers';
  info: {
    displayName: 'footer';
  };
  attributes: {
    footerCopyText: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Jaras \u00A9 2025 All rights reserved'>;
    logoText: Schema.Attribute.Component<'components.cta', false>;
    socialLinks: Schema.Attribute.Component<'components.cta', true>;
  };
}

export interface LayoutHeaderNav extends Struct.ComponentSchema {
  collectionName: 'components_layout_header_navs';
  info: {
    displayName: 'HeaderNav';
  };
  attributes: {
    ctaBtn: Schema.Attribute.Component<'components.cta', false>;
    logoText: Schema.Attribute.Component<'components.cta', false>;
  };
}

export interface LayoutHeroSection extends Struct.ComponentSchema {
  collectionName: 'components_layout_hero_sections';
  info: {
    displayName: 'heroSection';
  };
  attributes: {
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    heroslider: Schema.Attribute.Component<'layout.ads-banner', false>;
    image: Schema.Attribute.Media<'images'>;
    slider: Schema.Attribute.Component<'layout.ads-banner', false>;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: '';
    displayName: 'Seo';
    icon: 'allergies';
    name: 'Seo';
  };
  attributes: {
    metaDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    metaTitle: Schema.Attribute.String & Schema.Attribute.Required;
    shareImage: Schema.Attribute.Media<'images'>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'components.cta': ComponentsCta;
      'layout.ads-banner': LayoutAdsBanner;
      'layout.categories-section': LayoutCategoriesSection;
      'layout.footer': LayoutFooter;
      'layout.header-nav': LayoutHeaderNav;
      'layout.hero-section': LayoutHeroSection;
      'shared.seo': SharedSeo;
    }
  }
}
