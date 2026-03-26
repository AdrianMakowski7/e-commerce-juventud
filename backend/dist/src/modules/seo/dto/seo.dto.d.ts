export declare class UpdateSeoDto {
    siteName?: string;
    siteTitle?: string;
    siteDescription?: string;
    siteKeywords?: string[];
    ogImage?: string;
    ogType?: string;
    twitterCard?: string;
    twitterSite?: string;
    twitterCreator?: string;
    robots?: string;
    googleSiteVerification?: string;
    bingSiteVerification?: string;
    language?: string;
    region?: string;
    organizationType?: string;
    contactEmail?: string;
    contactPhone?: string;
    address?: {
        street?: string;
        city?: string;
        state?: string;
        zipCode?: string;
        country?: string;
    };
}
