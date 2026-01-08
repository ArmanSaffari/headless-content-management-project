import type { Schema, Struct } from '@strapi/strapi';

export interface ActionSendEmail extends Struct.ComponentSchema {
  collectionName: 'components_action_send_emails';
  info: {
    description: '';
    displayName: 'send Email';
    icon: 'play';
  };
  attributes: {
    conditionalRecipients: Schema.Attribute.JSON;
    enabled: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    errorOnFailure: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    html: Schema.Attribute.Text;
    isConditionalRecipients: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    isMultipleRecipients: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    recipients: Schema.Attribute.JSON;
    responseToUser: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    subject: Schema.Attribute.String;
    template: Schema.Attribute.Relation<
      'oneToOne',
      'api::email-template.email-template'
    >;
    text: Schema.Attribute.Text;
    to: Schema.Attribute.Email;
  };
}

export interface ActionSendToMailchimp extends Struct.ComponentSchema {
  collectionName: 'components_action_send_to_mailchimps';
  info: {
    displayName: 'Send To Mailchimp';
    icon: 'play';
  };
  attributes: {
    dataMapping: Schema.Attribute.JSON & Schema.Attribute.Required;
    enabled: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    errorOnFailure: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    listId: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ActionValidate extends Struct.ComponentSchema {
  collectionName: 'components_action_validates';
  info: {
    displayName: 'Validate';
    icon: 'check';
  };
  attributes: {
    enabled: Schema.Attribute.Boolean;
    errorOnFailure: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
  };
}

export interface CourseExternal extends Struct.ComponentSchema {
  collectionName: 'components_course_externals';
  info: {
    displayName: 'external';
  };
  attributes: {
    description: Schema.Attribute.String;
    externalLink: Schema.Attribute.String;
    externalSource: Schema.Attribute.Enumeration<
      ['Canva', 'Youtube', 'Vimeo', 'Other']
    >;
    title: Schema.Attribute.String;
  };
}

export interface CourseMedia extends Struct.ComponentSchema {
  collectionName: 'components_course_videos';
  info: {
    description: '';
    displayName: 'media';
  };
  attributes: {
    description: Schema.Attribute.Text;
    file: Schema.Attribute.Media<'videos' | 'images' | 'files'>;
    title: Schema.Attribute.String;
  };
}

export interface DonationOptions extends Struct.ComponentSchema {
  collectionName: 'components_donation_options';
  info: {
    displayName: 'options';
    icon: 'apps';
  };
  attributes: {
    option: Schema.Attribute.Decimal &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<0>;
  };
}

export interface FormCheckbox extends Struct.ComponentSchema {
  collectionName: 'components_form_checkboxes';
  info: {
    displayName: 'Checkbox';
    icon: 'check';
  };
  attributes: {
    defaultValue: Schema.Attribute.Boolean;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    settings: Schema.Attribute.JSON;
    styles: Schema.Attribute.JSON;
    widthPercent: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 100;
          min: 1;
        },
        number
      > &
      Schema.Attribute.DefaultTo<100>;
  };
}

export interface FormDatepick extends Struct.ComponentSchema {
  collectionName: 'components_form_datepicks';
  info: {
    displayName: 'datepick';
    icon: 'clock';
  };
  attributes: {
    defaultValue: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    placeholder: Schema.Attribute.String;
    required: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    settings: Schema.Attribute.JSON;
    styles: Schema.Attribute.JSON;
    widthPercent: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 100;
          min: 1;
        },
        number
      > &
      Schema.Attribute.DefaultTo<100>;
  };
}

export interface FormFile extends Struct.ComponentSchema {
  collectionName: 'components_form_files';
  info: {
    displayName: 'File';
    icon: 'file';
  };
  attributes: {
    accept: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    multiple: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    required: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    settings: Schema.Attribute.JSON;
    styles: Schema.Attribute.JSON;
    widthPercent: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 100;
          min: 1;
        },
        number
      > &
      Schema.Attribute.DefaultTo<100>;
  };
}

export interface FormInput extends Struct.ComponentSchema {
  collectionName: 'components_form_inputs';
  info: {
    displayName: 'input';
    icon: 'hashtag';
  };
  attributes: {
    defaultValue: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    placeholder: Schema.Attribute.String;
    required: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    settings: Schema.Attribute.JSON;
    styles: Schema.Attribute.JSON;
    type: Schema.Attribute.Enumeration<
      ['text', 'email', 'password', 'number', 'url', 'tel']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'text'>;
    widthPercent: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 100;
          min: 1;
        },
        number
      > &
      Schema.Attribute.DefaultTo<100>;
  };
}

export interface FormRadio extends Struct.ComponentSchema {
  collectionName: 'components_form_radios';
  info: {
    displayName: 'Radio';
    icon: 'clock';
  };
  attributes: {
    defaultValue: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    options: Schema.Attribute.JSON & Schema.Attribute.Required;
    settings: Schema.Attribute.JSON;
    styles: Schema.Attribute.JSON;
    widthPercent: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 100;
          min: 1;
        },
        number
      > &
      Schema.Attribute.DefaultTo<100>;
  };
}

export interface FormSelect extends Struct.ComponentSchema {
  collectionName: 'components_form_selects';
  info: {
    displayName: 'select';
    icon: 'quote';
  };
  attributes: {
    defaultValue: Schema.Attribute.String;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    options: Schema.Attribute.JSON & Schema.Attribute.Required;
    placeholder: Schema.Attribute.String;
    required: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    settings: Schema.Attribute.JSON;
    styles: Schema.Attribute.JSON;
    widthPercent: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 100;
          min: 1;
        },
        number
      > &
      Schema.Attribute.DefaultTo<100>;
  };
}

export interface FormTextarea extends Struct.ComponentSchema {
  collectionName: 'components_form_textareas';
  info: {
    displayName: 'textarea';
    icon: 'italic';
  };
  attributes: {
    defaultValue: Schema.Attribute.Text;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    placeholder: Schema.Attribute.String;
    required: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    settings: Schema.Attribute.JSON;
    styles: Schema.Attribute.JSON;
    widthPercent: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 100;
          min: 1;
        },
        number
      > &
      Schema.Attribute.DefaultTo<100>;
  };
}

export interface OrderOrderItem extends Struct.ComponentSchema {
  collectionName: 'components_order_order_items';
  info: {
    displayName: 'Order Item';
  };
  attributes: {
    attendee: Schema.Attribute.Relation<'oneToOne', 'api::attendee.attendee'>;
    donation_campaign: Schema.Attribute.Relation<
      'oneToOne',
      'api::donation-campaign.donation-campaign'
    >;
    itemPrice: Schema.Attribute.Decimal;
    itemType: Schema.Attribute.Enumeration<
      ['attendee', 'subscription', 'donation']
    >;
    subscription: Schema.Attribute.Relation<
      'oneToOne',
      'api::subscription.subscription'
    >;
  };
}

export interface SharedAccordion extends Struct.ComponentSchema {
  collectionName: 'components_shared_accordions';
  info: {
    description: '';
    displayName: 'Accordion';
    icon: 'bulletList';
  };
  attributes: {
    customCss: Schema.Attribute.Text;
    items: Schema.Attribute.Component<'shared.accordion-item', true>;
    primaryColor: Schema.Attribute.String;
    showTitle: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    styles: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
    title: Schema.Attribute.String;
  };
}

export interface SharedAccordionItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_items';
  info: {
    description: '';
    displayName: 'Accordion Item';
    icon: 'arrowRight';
  };
  attributes: {
    content: Schema.Attribute.Text;
    styles: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
    title: Schema.Attribute.String;
  };
}

export interface SharedCarousel extends Struct.ComponentSchema {
  collectionName: 'components_shared_carousels';
  info: {
    description: '';
    displayName: 'Carousel';
    icon: 'dashboard';
  };
  attributes: {
    buttonLink: Schema.Attribute.String;
    buttonText: Schema.Attribute.String;
    items: Schema.Attribute.Component<'shared.carousel-item', true>;
    showButton: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    showTitle: Schema.Attribute.Boolean;
    styles: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
    title: Schema.Attribute.String;
  };
}

export interface SharedCarouselItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_carousel_items';
  info: {
    description: '';
    displayName: 'Carousel Item';
    icon: 'expand';
  };
  attributes: {
    buttonLink: Schema.Attribute.String;
    buttonText: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    file: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    showButton: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    styles: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
    title: Schema.Attribute.String;
  };
}

export interface SharedCta extends Struct.ComponentSchema {
  collectionName: 'components_shared_ctas';
  info: {
    description: '';
    displayName: 'CTA';
    icon: 'expand';
  };
  attributes: {
    buttonLink: Schema.Attribute.String;
    buttonText: Schema.Attribute.String;
    customCss: Schema.Attribute.Text;
    description: Schema.Attribute.Text;
    showButton: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    styles: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
    title: Schema.Attribute.String;
  };
}

export interface SharedCustomHtml extends Struct.ComponentSchema {
  collectionName: 'components_shared_custom_htmls';
  info: {
    displayName: 'Custom HTML';
    icon: 'code';
  };
  attributes: {
    content: Schema.Attribute.Text;
    css: Schema.Attribute.Text;
    styles: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
  };
}

export interface SharedDonation extends Struct.ComponentSchema {
  collectionName: 'components_shared_donations';
  info: {
    description: '';
    displayName: 'Donation';
    icon: 'magic';
  };
  attributes: {
    donation_campaign: Schema.Attribute.Relation<
      'oneToOne',
      'api::donation-campaign.donation-campaign'
    >;
    showBlocks: Schema.Attribute.Boolean;
    showDetails: Schema.Attribute.Boolean;
    styles: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
  };
}

export interface SharedEvent extends Struct.ComponentSchema {
  collectionName: 'components_shared_events';
  info: {
    displayName: 'Event';
    icon: 'crop';
  };
  attributes: {
    event: Schema.Attribute.Relation<'oneToOne', 'api::article.article'>;
    showBlocks: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    showDetails: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    Styles: Schema.Attribute.JSON;
  };
}

export interface SharedForm extends Struct.ComponentSchema {
  collectionName: 'components_shared_forms';
  info: {
    displayName: 'Form';
    icon: 'form';
  };
  attributes: {
    customCss: Schema.Attribute.JSON;
    description: Schema.Attribute.Text;
    formId: Schema.Attribute.Relation<'oneToOne', 'api::form.form'>;
    showDescription: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<true>;
    showTitle: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    styles: Schema.Attribute.JSON;
    title: Schema.Attribute.String;
    variant: Schema.Attribute.Enumeration<
      ['archives-newsletter', 'contact-us', 'custom']
    >;
  };
}

export interface SharedGallery extends Struct.ComponentSchema {
  collectionName: 'components_shared_galleries';
  info: {
    description: '';
    displayName: 'Gallery';
    icon: 'apps';
  };
  attributes: {
    buttonLink: Schema.Attribute.String;
    buttonText: Schema.Attribute.String;
    customCss: Schema.Attribute.Text;
    description: Schema.Attribute.Text;
    items: Schema.Attribute.Component<'shared.gallery-item', true>;
    primaryColor: Schema.Attribute.String;
    showButton: Schema.Attribute.Boolean;
    showDescription: Schema.Attribute.Boolean;
    showTitle: Schema.Attribute.Boolean;
    styles: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
    title: Schema.Attribute.String;
    variant: Schema.Attribute.Enumeration<
      [
        'primary-horizontal-slider',
        'secondary-horizontal-slider',
        'two-row-horizontal-slider',
        'multi-cards',
      ]
    >;
  };
}

export interface SharedGalleryItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_gallery_items';
  info: {
    description: '';
    displayName: 'Gallery Item';
    icon: 'picture';
  };
  attributes: {
    caption: Schema.Attribute.String;
    externalLink: Schema.Attribute.String;
    file: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    isExternal: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<false>;
    link: Schema.Attribute.String;
    showCaption: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    showTitle: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    styles: Schema.Attribute.JSON;
    title: Schema.Attribute.String;
  };
}

export interface SharedMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_media';
  info: {
    description: '';
    displayName: 'Media';
    icon: 'file-video';
  };
  attributes: {
    caption: Schema.Attribute.Text;
    customCss: Schema.Attribute.Text;
    description: Schema.Attribute.Text;
    externalLink: Schema.Attribute.String;
    file: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    imageWidthPercentage: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 100;
          min: 0;
        },
        number
      > &
      Schema.Attribute.DefaultTo<50>;
    isExternal: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    link: Schema.Attribute.String;
    separatedTitle: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    showCaption: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    showDescription: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<true>;
    showSubtitle: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    showTitle: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    styles: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String;
    titlePosition: Schema.Attribute.Enumeration<
      ['overlay', 'top', 'bottom', 'left', 'right']
    >;
    type: Schema.Attribute.Enumeration<['video', 'image']>;
  };
}

export interface SharedMultiColumnItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_multi_column_items';
  info: {
    displayName: 'Multi Column Item';
    icon: 'check';
  };
  attributes: {
    body: Schema.Attribute.Text;
    customCss: Schema.Attribute.Text;
    file: Schema.Attribute.Media<'images'>;
    styles: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
  };
}

export interface SharedMultiColumnRichText extends Struct.ComponentSchema {
  collectionName: 'components_shared_multi_column_rich_texts';
  info: {
    description: '';
    displayName: 'Multi Column Rich Text';
    icon: 'filter';
  };
  attributes: {
    description: Schema.Attribute.Text;
    items: Schema.Attribute.Component<'shared.multi-column-item', true>;
    numberOfColumns: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<1>;
    primaryColor: Schema.Attribute.String;
    showDescription: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<true>;
    showTitle: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    styles: Schema.Attribute.JSON;
    title: Schema.Attribute.String;
  };
}

export interface SharedQuote extends Struct.ComponentSchema {
  collectionName: 'components_shared_quotes';
  info: {
    displayName: 'Quote';
    icon: 'indent';
  };
  attributes: {
    body: Schema.Attribute.Text;
    customCss: Schema.Attribute.Text & Schema.Attribute.DefaultTo<''>;
    styles: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
    title: Schema.Attribute.String;
  };
}

export interface SharedRichText extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_texts';
  info: {
    description: '';
    displayName: 'Rich text';
    icon: 'align-justify';
  };
  attributes: {
    body: Schema.Attribute.Text;
    customCss: Schema.Attribute.Text;
    styles: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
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

export interface SharedSlider extends Struct.ComponentSchema {
  collectionName: 'components_shared_sliders';
  info: {
    description: '';
    displayName: 'Slider';
    icon: 'address-book';
  };
  attributes: {
    customCss: Schema.Attribute.Text & Schema.Attribute.DefaultTo<''>;
    files: Schema.Attribute.Media<'images', true>;
    styles: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
    title: Schema.Attribute.String;
  };
}

export interface SharedTag extends Struct.ComponentSchema {
  collectionName: 'components_shared_tags';
  info: {
    displayName: 'Tag';
    icon: 'pin';
  };
  attributes: {
    name: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedTimeline extends Struct.ComponentSchema {
  collectionName: 'components_shared_timeline';
  info: {
    displayName: 'Timeline';
    icon: 'bulletList';
  };
  attributes: {
    customCss: Schema.Attribute.Text & Schema.Attribute.DefaultTo<''>;
    items: Schema.Attribute.Component<'shared.timeline-item', true>;
    styles: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
    title: Schema.Attribute.String;
  };
}

export interface SharedTimelineItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_timeline_items';
  info: {
    description: '';
    displayName: 'Timeline Item';
    icon: 'arrowRight';
  };
  attributes: {
    content: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedVideo extends Struct.ComponentSchema {
  collectionName: 'components_shared_videos';
  info: {
    description: '';
    displayName: 'Video';
    icon: 'play';
  };
  attributes: {
    customCss: Schema.Attribute.Text;
    description: Schema.Attribute.Text;
    descriptionPosition: Schema.Attribute.Enumeration<
      ['top', 'bottom', 'left', 'right']
    >;
    externalLink: Schema.Attribute.String;
    externalSource: Schema.Attribute.Enumeration<['Youtube', 'Vimeo', 'Other']>;
    file: Schema.Attribute.Media<'videos'>;
    isExternal: Schema.Attribute.Boolean;
    showDescription: Schema.Attribute.Boolean;
    showTitle: Schema.Attribute.Boolean;
    styles: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
    title: Schema.Attribute.String;
  };
}

export interface SharedVisualEditor extends Struct.ComponentSchema {
  collectionName: 'components_shared_visual_editors';
  info: {
    displayName: 'Visual Editor';
    icon: 'book';
  };
  attributes: {
    content: Schema.Attribute.Text;
    css: Schema.Attribute.Text;
    styles: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
  };
}

export interface SharedWidget extends Struct.ComponentSchema {
  collectionName: 'components_shared_widgets';
  info: {
    displayName: 'widget';
    icon: 'book';
  };
  attributes: {
    customCss: Schema.Attribute.JSON;
    data: Schema.Attribute.JSON;
    styles: Schema.Attribute.JSON;
    variant: Schema.Attribute.Enumeration<
      [
        'exhibition-hero',
        'related-exhibitions',
        'all-galleries',
        'materials-decades',
        'newsletter',
      ]
    >;
  };
}

export interface SiteDomains extends Struct.ComponentSchema {
  collectionName: 'components_site_domains';
  info: {
    displayName: 'domains';
    icon: 'globe';
  };
  attributes: {
    name: Schema.Attribute.String;
  };
}

export interface SiteWorkingHours extends Struct.ComponentSchema {
  collectionName: 'components_site_working_hours';
  info: {
    description: 'Fixed 7-day weekly working hours with isClosed flag (CamelCase)';
    displayName: 'Working Hours';
    icon: 'clock';
  };
  attributes: {
    fridayEndTime: Schema.Attribute.Time;
    fridayIsClosed: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    fridayStartTime: Schema.Attribute.Time;
    mondayEndTime: Schema.Attribute.Time;
    mondayIsClosed: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    mondayStartTime: Schema.Attribute.Time;
    saturdayEndTime: Schema.Attribute.Time;
    saturdayIsClosed: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    saturdayStartTime: Schema.Attribute.Time;
    sundayEndTime: Schema.Attribute.Time;
    sundayIsClosed: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    sundayStartTime: Schema.Attribute.Time;
    thursdayEndTime: Schema.Attribute.Time;
    thursdayIsClosed: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    thursdayStartTime: Schema.Attribute.Time;
    tuesdayEndTime: Schema.Attribute.Time;
    tuesdayIsClosed: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    tuesdayStartTime: Schema.Attribute.Time;
    wednesdayEndTime: Schema.Attribute.Time;
    wednesdayIsClosed: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    wednesdayStartTime: Schema.Attribute.Time;
  };
}

export interface SiteWorkingHoursException extends Struct.ComponentSchema {
  collectionName: 'components_site_working_hours_exceptions';
  info: {
    description: 'Exception to regular working hours (by date)';
    displayName: 'Working Hour Exception';
    icon: 'calendar-x';
  };
  attributes: {
    date: Schema.Attribute.Date & Schema.Attribute.Required;
    description_en: Schema.Attribute.Text;
    description_fr: Schema.Attribute.Text;
    endTime: Schema.Attribute.Time;
    isClosed: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<false>;
    startTime: Schema.Attribute.Time;
  };
}

export interface SubscriptionSubscriptionRule extends Struct.ComponentSchema {
  collectionName: 'components_subscription_subscription_rule_s';
  info: {
    displayName: 'Subscription-Rule ';
    icon: 'bell';
  };
  attributes: {
    event_categories: Schema.Attribute.Relation<
      'oneToMany',
      'api::event-category.event-category'
    >;
    event_series: Schema.Attribute.Relation<
      'oneToMany',
      'api::event-serie.event-serie'
    >;
    events: Schema.Attribute.Relation<'oneToMany', 'api::event.event'>;
    ruleType: Schema.Attribute.Enumeration<['include', 'exclude']> &
      Schema.Attribute.Required;
    targetType: Schema.Attribute.Enumeration<['event', 'category', 'series']> &
      Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'action.send-email': ActionSendEmail;
      'action.send-to-mailchimp': ActionSendToMailchimp;
      'action.validate': ActionValidate;
      'course.external': CourseExternal;
      'course.media': CourseMedia;
      'donation.options': DonationOptions;
      'form.checkbox': FormCheckbox;
      'form.datepick': FormDatepick;
      'form.file': FormFile;
      'form.input': FormInput;
      'form.radio': FormRadio;
      'form.select': FormSelect;
      'form.textarea': FormTextarea;
      'order.order-item': OrderOrderItem;
      'shared.accordion': SharedAccordion;
      'shared.accordion-item': SharedAccordionItem;
      'shared.carousel': SharedCarousel;
      'shared.carousel-item': SharedCarouselItem;
      'shared.cta': SharedCta;
      'shared.custom-html': SharedCustomHtml;
      'shared.donation': SharedDonation;
      'shared.event': SharedEvent;
      'shared.form': SharedForm;
      'shared.gallery': SharedGallery;
      'shared.gallery-item': SharedGalleryItem;
      'shared.media': SharedMedia;
      'shared.multi-column-item': SharedMultiColumnItem;
      'shared.multi-column-rich-text': SharedMultiColumnRichText;
      'shared.quote': SharedQuote;
      'shared.rich-text': SharedRichText;
      'shared.seo': SharedSeo;
      'shared.slider': SharedSlider;
      'shared.tag': SharedTag;
      'shared.timeline': SharedTimeline;
      'shared.timeline-item': SharedTimelineItem;
      'shared.video': SharedVideo;
      'shared.visual-editor': SharedVisualEditor;
      'shared.widget': SharedWidget;
      'site.domains': SiteDomains;
      'site.working-hours': SiteWorkingHours;
      'site.working-hours-exception': SiteWorkingHoursException;
      'subscription.subscription-rule': SubscriptionSubscriptionRule;
    }
  }
}
