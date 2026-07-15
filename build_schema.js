const fs = require('fs');
const schema = [
  {
    name: "theme_info",
    theme_name: "Ethnic Fashion",
    theme_version: "1.0.0",
    theme_author: "Deep",
    theme_documentation_url: "https://example.com",
    theme_support_url: "https://example.com"
  },
  {
    name: "Branding",
    settings: [
      { type: "image_picker", id: "logo", label: "Desktop logo" },
      { type: "image_picker", id: "logo_mobile", label: "Mobile logo" },
      { type: "image_picker", id: "logo_transparent", label: "Transparent header logo" },
      { type: "image_picker", id: "logo_sticky", label: "Sticky header logo" },
      { type: "image_picker", id: "favicon", label: "Favicon" },
      { type: "range", id: "logo_width", min: 50, max: 300, step: 10, default: 120, unit: "px", label: "Desktop logo width" },
      { type: "range", id: "logo_width_mobile", min: 50, max: 200, step: 10, default: 90, unit: "px", label: "Mobile logo width" },
      { type: "text", id: "logo_text", label: "Text logo fallback", default: "My Store" }
    ]
  },
  {
    name: "Typography",
    settings: [
      { type: "font_picker", id: "font_body", label: "Body font", default: "assistant_n4" },
      { type: "font_picker", id: "font_heading", label: "Heading font", default: "assistant_n4" },
      { type: "font_picker", id: "font_accent", label: "Accent font", default: "assistant_n4" },
      { type: "font_picker", id: "font_navigation", label: "Navigation font", default: "assistant_n4" },
      { type: "font_picker", id: "font_button", label: "Button font", default: "assistant_n4" },
      { type: "range", id: "font_size_base", min: 12, max: 24, step: 1, default: 16, unit: "px", label: "Base font size" },
      { type: "range", id: "heading_scale", min: 100, max: 300, step: 10, default: 100, unit: "%", label: "Heading scale" },
      { type: "range", id: "line_height_body", min: 1, max: 2, step: 0.1, default: 1.5, label: "Body line height" },
      { type: "range", id: "line_height_heading", min: 1, max: 2, step: 0.1, default: 1.2, label: "Heading line height" },
      { type: "range", id: "letter_spacing", min: 0, max: 10, step: 1, default: 0, unit: "px", label: "Letter spacing" },
      { type: "checkbox", id: "uppercase_navigation", label: "Uppercase navigation toggle", default: false },
      { type: "checkbox", id: "uppercase_button", label: "Uppercase button toggle", default: false }
    ]
  },
  {
    name: "Color schemes",
    settings: [
      {
        type: "color_scheme_group",
        id: "color_schemes",
        role: {
          text: "text",
          background: { solid: "background", gradient: "background_gradient" },
          links: "link",
          icons: "text",
          primary_button: "button",
          on_primary_button: "button_text",
          primary_button_border: "button",
          secondary_button: "secondary_button",
          on_secondary_button: "secondary_button_text",
          secondary_button_border: "secondary_button_border"
        },
        definition: [
          { type: "color", id: "background", label: "Background", default: "#ffffff" },
          { type: "color_background", id: "background_gradient", label: "Background gradient" },
          { type: "color", id: "text", label: "Main text", default: "#121212" },
          { type: "color", id: "text_secondary", label: "Secondary text", default: "#757575" },
          { type: "color", id: "heading", label: "Heading", default: "#000000" },
          { type: "color", id: "link", label: "Link", default: "#121212" },
          { type: "color", id: "button", label: "Button background", default: "#121212" },
          { type: "color", id: "button_text", label: "Button text", default: "#ffffff" },
          { type: "color", id: "secondary_button", label: "Secondary button background", default: "transparent" },
          { type: "color", id: "secondary_button_text", label: "Secondary button text", default: "#121212" },
          { type: "color", id: "secondary_button_border", label: "Secondary button border", default: "#121212" },
          { type: "color", id: "border", label: "Border", default: "#e0e0e0" },
          { type: "color", id: "sale", label: "Sale", default: "#c00000" },
          { type: "color", id: "discount", label: "Discount", default: "#008000" },
          { type: "color", id: "success", label: "Success", default: "#008000" },
          { type: "color", id: "warning", label: "Warning", default: "#ffa500" },
          { type: "color", id: "error", label: "Error", default: "#c00000" },
          { type: "color", id: "sold_out", label: "Sold-out", default: "#757575" },
          { type: "color", id: "overlay", label: "Overlay", default: "#000000" },
          { type: "color", id: "focus", label: "Focus color", default: "#0055ff" }
        ]
      }
    ]
  },
  {
    name: "Layout",
    settings: [
      { type: "range", id: "page_width", min: 1000, max: 1600, step: 100, default: 1200, unit: "px", label: "Maximum page width" },
      { type: "range", id: "page_width_narrow", min: 600, max: 1000, step: 50, default: 800, unit: "px", label: "Narrow content width" },
      { type: "checkbox", id: "layout_full_width", label: "Full-width layout toggle", default: false },
      { type: "range", id: "padding_desktop", min: 0, max: 100, step: 4, default: 40, unit: "px", label: "Desktop side padding" },
      { type: "range", id: "padding_tablet", min: 0, max: 100, step: 4, default: 24, unit: "px", label: "Tablet side padding" },
      { type: "range", id: "padding_mobile", min: 0, max: 100, step: 4, default: 16, unit: "px", label: "Mobile side padding" },
      { type: "range", id: "section_spacing_desktop", min: 0, max: 100, step: 4, default: 60, unit: "px", label: "Desktop section spacing" },
      { type: "range", id: "section_spacing_mobile", min: 0, max: 100, step: 4, default: 40, unit: "px", label: "Mobile section spacing" },
      { type: "range", id: "grid_gap_desktop", min: 0, max: 40, step: 4, default: 24, unit: "px", label: "Desktop grid gap" },
      { type: "range", id: "grid_gap_mobile", min: 0, max: 40, step: 4, default: 16, unit: "px", label: "Mobile grid gap" },
      { type: "range", id: "button_radius", min: 0, max: 40, step: 2, default: 4, unit: "px", label: "Button radius" },
      { type: "range", id: "card_radius", min: 0, max: 40, step: 2, default: 8, unit: "px", label: "Card radius" },
      { type: "range", id: "input_radius", min: 0, max: 40, step: 2, default: 4, unit: "px", label: "Input radius" },
      { type: "range", id: "media_radius", min: 0, max: 40, step: 2, default: 8, unit: "px", label: "Media radius" }
    ]
  },
  {
    name: "Buttons",
    settings: [
      { type: "select", id: "button_solid_style", label: "Solid button style", options: [{value: "default", label: "Default"}], default: "default" },
      { type: "select", id: "button_outline_style", label: "Outline button style", options: [{value: "default", label: "Default"}], default: "default" },
      { type: "select", id: "button_link_style", label: "Text-link style", options: [{value: "default", label: "Default"}], default: "default" },
      { type: "range", id: "button_height", min: 30, max: 80, step: 2, default: 48, unit: "px", label: "Button height" },
      { type: "range", id: "button_border_width", min: 0, max: 10, step: 1, default: 1, unit: "px", label: "Border width" },
      { type: "range", id: "button_font_size", min: 10, max: 30, step: 1, default: 16, unit: "px", label: "Font size" },
      { type: "select", id: "button_font_weight", label: "Font weight", options: [{value: "400", label: "Normal"}, {value: "600", label: "Semi-bold"}, {value: "700", label: "Bold"}], default: "600" },
      { type: "range", id: "button_letter_spacing", min: 0, max: 10, step: 1, default: 1, unit: "px", label: "Letter spacing" },
      { type: "select", id: "button_hover_animation", label: "Hover animation", options: [{value: "none", label: "None"}, {value: "fade", label: "Fade"}], default: "none" },
      { type: "checkbox", id: "button_arrow_icon", label: "Arrow icon toggle", default: false },
      { type: "checkbox", id: "button_mobile_full", label: "Mobile full-width buttons", default: true }
    ]
  },
  {
    name: "Cards",
    settings: [
      { type: "color", id: "card_background", label: "Card background", default: "#ffffff" },
      { type: "color", id: "card_border", label: "Border", default: "#e0e0e0" },
      { type: "range", id: "card_border_width", min: 0, max: 5, step: 1, default: 1, unit: "px", label: "Border width" },
      { type: "range", id: "card_radius_global", min: 0, max: 40, step: 2, default: 8, unit: "px", label: "Radius" },
      { type: "select", id: "card_shadow", label: "Shadow", options: [{value: "none", label: "None"}, {value: "soft", label: "Soft"}], default: "none" },
      { type: "range", id: "card_padding", min: 0, max: 40, step: 4, default: 16, unit: "px", label: "Padding" },
      { type: "range", id: "card_image_radius", min: 0, max: 40, step: 2, default: 8, unit: "px", label: "Image radius" },
      { type: "checkbox", id: "card_equal_height", label: "Equal-height cards", default: true },
      { type: "checkbox", id: "card_hover_zoom", label: "Hover zoom", default: true },
      { type: "checkbox", id: "card_hover_lift", label: "Hover lift", default: false },
      { type: "checkbox", id: "card_hover_shadow", label: "Hover shadow", default: false }
    ]
  },
  {
    name: "Animations",
    settings: [
      { type: "checkbox", id: "enable_animations", label: "Enable animations", default: true },
      { type: "select", id: "animation_type", label: "Animation type", options: [{value: "fade", label: "Fade"}, {value: "fade-up", label: "Fade up"}, {value: "slide-up", label: "Slide up"}, {value: "slide-left", label: "Slide left"}, {value: "slide-right", label: "Slide right"}, {value: "zoom", label: "Zoom"}], default: "fade-up" },
      { type: "range", id: "animation_duration", min: 100, max: 2000, step: 100, default: 500, unit: "ms", label: "Duration" },
      { type: "range", id: "animation_delay", min: 0, max: 1000, step: 50, default: 0, unit: "ms", label: "Delay" },
      { type: "checkbox", id: "animation_stagger", label: "Stagger cards", default: true },
      { type: "select", id: "page_transition", label: "Page transition", options: [{value: "none", label: "None"}, {value: "fade", label: "Fade"}], default: "none" },
      { type: "checkbox", id: "reduced_motion", label: "Reduced-motion support", default: true }
    ]
  },
  {
    name: "Product cards",
    settings: [
      { type: "select", id: "product_image_ratio", label: "Image ratio", options: [{value: "adapt", label: "Adapt to image"}, {value: "portrait", label: "Portrait"}, {value: "square", label: "Square"}], default: "portrait" },
      { type: "checkbox", id: "product_second_image", label: "Second image on hover", default: true },
      { type: "checkbox", id: "product_show_vendor", label: "Show vendor", default: false },
      { type: "checkbox", id: "product_show_type", label: "Show product type", default: false },
      { type: "checkbox", id: "product_show_rating", label: "Show rating", default: true },
      { type: "checkbox", id: "product_show_review_count", label: "Show review count", default: true },
      { type: "checkbox", id: "product_show_subtitle", label: "Show subtitle", default: true },
      { type: "checkbox", id: "product_show_price", label: "Show price", default: true },
      { type: "checkbox", id: "product_show_compare_price", label: "Show compare-at price", default: true },
      { type: "checkbox", id: "product_show_discount_percentage", label: "Show discount percentage", default: true },
      { type: "checkbox", id: "product_show_amount_saved", label: "Show amount saved", default: false },
      { type: "checkbox", id: "product_show_new_badge", label: "Show New badge", default: true },
      { type: "checkbox", id: "product_show_best_seller_badge", label: "Show Best Seller badge", default: true },
      { type: "checkbox", id: "product_show_sale_badge", label: "Show Sale badge", default: true },
      { type: "checkbox", id: "product_show_sold_out_badge", label: "Show Sold Out badge", default: true },
      { type: "checkbox", id: "product_show_low_stock_badge", label: "Show low-stock badge", default: true },
      { type: "checkbox", id: "product_show_color_swatches", label: "Show color swatches", default: true },
      { type: "checkbox", id: "product_show_image_swatches", label: "Show image swatches", default: false },
      { type: "checkbox", id: "product_show_sizes", label: "Show sizes", default: true },
      { type: "checkbox", id: "product_show_quick_add", label: "Show Quick Add", default: true },
      { type: "checkbox", id: "product_show_quick_view", label: "Show Quick View", default: true },
      { type: "checkbox", id: "product_show_wishlist", label: "Show Wishlist", default: false },
      { type: "select", id: "product_badge_position", label: "Badge position", options: [{value: "top_left", label: "Top left"}, {value: "top_right", label: "Top right"}], default: "top_left" },
      { type: "select", id: "product_text_alignment", label: "Card text alignment", options: [{value: "left", label: "Left"}, {value: "center", label: "Center"}], default: "left" }
    ]
  },
  {
    name: "Cart",
    settings: [
      { type: "select", id: "cart_type", label: "Cart type", options: [{value: "drawer", label: "Drawer"}, {value: "notification", label: "Notification"}, {value: "page", label: "Page"}], default: "drawer" },
      { type: "number", id: "cart_free_shipping_threshold", label: "Free-shipping threshold", default: 100 },
      { type: "checkbox", id: "cart_show_note", label: "Show cart note", default: true },
      { type: "checkbox", id: "cart_show_recommendations", label: "Show recommendations", default: true },
      { type: "collection", id: "cart_recommendation_collection", label: "Recommendation collection" },
      { type: "checkbox", id: "cart_show_gift_wrap", label: "Show gift wrap", default: false },
      { type: "product", id: "cart_gift_wrap_product", label: "Gift-wrap product" },
      { type: "checkbox", id: "cart_show_discount", label: "Show discount field", default: false },
      { type: "checkbox", id: "cart_show_terms", label: "Show terms checkbox", default: false },
      { type: "image_picker", id: "cart_empty_image", label: "Empty-cart image" },
      { type: "text", id: "cart_empty_heading", label: "Empty-cart heading", default: "Your cart is empty" },
      { type: "richtext", id: "cart_empty_text", label: "Empty-cart text", default: "<p>Continue shopping to explore our collections.</p>" },
      { type: "text", id: "cart_empty_button", label: "Empty-cart button", default: "Continue Shopping" },
      { type: "collection", id: "cart_empty_collection", label: "Empty-cart collection" }
    ]
  },
  {
    name: "Search",
    settings: [
      { type: "checkbox", id: "search_predictive_enable", label: "Enable predictive search", default: true },
      { type: "checkbox", id: "search_show_products", label: "Show product results", default: true },
      { type: "checkbox", id: "search_show_collections", label: "Show collection results", default: true },
      { type: "checkbox", id: "search_show_articles", label: "Show article results", default: true },
      { type: "checkbox", id: "search_show_pages", label: "Show page results", default: true },
      { type: "checkbox", id: "search_show_image", label: "Show product image", default: true },
      { type: "checkbox", id: "search_show_price", label: "Show product price", default: true },
      { type: "checkbox", id: "search_show_vendor", label: "Show vendor", default: false },
      { type: "range", id: "search_max_suggestions", min: 1, max: 10, step: 1, default: 5, label: "Maximum suggestions" },
      { type: "text", id: "search_trending", label: "Trending searches", default: "Chaniya Choli, Navratri Skirts" }
    ]
  },
  {
    name: "Localization",
    settings: [
      { type: "checkbox", id: "enable_country_selector", label: "Enable country selector", default: true },
      { type: "checkbox", id: "enable_language_selector", label: "Enable language selector", default: true },
      { type: "checkbox", id: "show_country_flag", label: "Show country flag", default: true },
      { type: "checkbox", id: "show_country_name", label: "Show country name", default: true },
      { type: "checkbox", id: "show_currency_code", label: "Show currency code", default: true },
      { type: "select", id: "localization_style", label: "Localization style", options: [{value: "dropdown", label: "Dropdown"}, {value: "drawer", label: "Drawer"}], default: "dropdown" }
    ]
  },
  {
    name: "Social media",
    settings: [
      { type: "text", id: "social_instagram_link", label: "Instagram" },
      { type: "text", id: "social_facebook_link", label: "Facebook" },
      { type: "text", id: "social_pinterest_link", label: "Pinterest" },
      { type: "text", id: "social_youtube_link", label: "YouTube" },
      { type: "text", id: "social_tiktok_link", label: "TikTok" },
      { type: "text", id: "social_x_link", label: "X" },
      { type: "text", id: "social_snapchat_link", label: "Snapchat" },
      { type: "text", id: "social_linkedin_link", label: "LinkedIn" }
    ]
  }
];

fs.writeFileSync('/Users/deep/Developer/2026/dawn/banana-main/config/settings_schema.json', JSON.stringify(schema, null, 2));
