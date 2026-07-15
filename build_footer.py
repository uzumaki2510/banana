import json

liquid = """
{{ 'component-footer.css' | asset_url | stylesheet_tag }}
{{ 'component-list-menu.css' | asset_url | stylesheet_tag }}
{{ 'component-list-payment.css' | asset_url | stylesheet_tag }}
{{ 'component-list-social.css' | asset_url | stylesheet_tag }}

{%- style -%}
  .footer {
    background-color: {{ section.settings.bg_color | default: 'transparent' }};
    color: {{ section.settings.text_color | default: 'inherit' }};
    border-top: {{ section.settings.border_top_width }}px solid {{ section.settings.border_color }};
    border-bottom: {{ section.settings.border_bottom_width }}px solid {{ section.settings.border_color }};
  }
  .footer__heading {
    color: {{ section.settings.heading_color | default: 'inherit' }};
  }
  .footer__link {
    color: {{ section.settings.link_color | default: 'inherit' }};
  }
  .footer__link:hover {
    color: {{ section.settings.link_hover_color | default: 'inherit' }};
  }
  .footer-block--menu {
    gap: {{ section.settings.link_spacing }}px;
  }
  .section-{{ section.id }}-padding {
    padding-top: {{ section.settings.padding_top_mobile }}px;
    padding-bottom: {{ section.settings.padding_bottom_mobile }}px;
  }
  @media screen and (min-width: 750px) {
    .section-{{ section.id }}-padding {
      padding-top: {{ section.settings.padding_top }}px;
      padding-bottom: {{ section.settings.padding_bottom }}px;
    }
    .footer__blocks-wrapper {
      gap: {{ section.settings.row_gap }}px {{ section.settings.column_gap }}px;
    }
  }
{%- endstyle -%}

{%- if section.settings.enable_trust -%}
  <div class="footer-trust page-width">
    <div class="footer-trust__grid grid grid--{{ section.settings.trust_columns_mobile }}-col grid--{{ section.settings.trust_columns_desktop }}-col-desktop">
      {%- for block in section.blocks -%}
        {%- if block.type == 'trust_benefit' -%}
          <div class="footer-trust__item" {{ block.shopify_attributes }}>
            {%- if block.settings.icon != 'none' -%}
              {% render 'icon', icon: block.settings.icon %}
            {%- endif -%}
            <div class="footer-trust__text">
              {%- if block.settings.heading != blank -%}
                <p class="footer-trust__heading">{{ block.settings.heading }}</p>
              {%- endif -%}
              {%- if block.settings.text != blank -%}
                <div class="footer-trust__subtext">{{ block.settings.text }}</div>
              {%- endif -%}
            </div>
          </div>
        {%- endif -%}
      {%- endfor -%}
    </div>
  </div>
{%- endif -%}

<footer class="footer section-{{ section.id }}-padding color-{{ section.settings.color_scheme }} gradient">
  {%- if section.settings.newsletter_position == 'top' -%}
    {%- render 'footer-newsletter', section: section -%}
  {%- endif -%}

  <div class="footer__content-top page-width{% if section.settings.full_width %} page-width--full{% endif %}">
    <div class="footer__blocks-wrapper grid grid--1-col grid--{{ section.settings.columns_desktop }}-col-desktop">
      {%- for block in section.blocks -%}
        {%- case block.type -%}
          {%- when 'brand_information' -%}
            <div class="footer-block grid__item footer-block--brand" {{ block.shopify_attributes }}>
              {%- if block.settings.logo != blank -%}
                {%- assign logo_height = block.settings.logo_width | divided_by: block.settings.logo.aspect_ratio -%}
                {{ block.settings.logo | image_url: width: 500 | image_tag: width: block.settings.logo_width, height: logo_height, class: 'footer-block__logo' }}
              {%- endif -%}
              {%- if block.settings.heading != blank -%}
                <h2 class="footer-block__heading">{{ block.settings.heading }}</h2>
              {%- endif -%}
              {%- if block.settings.text != blank -%}
                <div class="footer-block__text rte">{{ block.settings.text }}</div>
              {%- endif -%}
              {%- if block.settings.show_social -%}
                {%- render 'social-icons', class: 'footer__list-social' -%}
              {%- endif -%}
              {%- if section.settings.newsletter_position == 'brand' -%}
                {%- render 'footer-newsletter', section: section -%}
              {%- endif -%}
            </div>

          {%- when 'link_list' -%}
            <div class="footer-block grid__item footer-block--menu" {{ block.shopify_attributes }}>
              {%- if section.settings.mobile_accordions -%}
                <details class="footer-block__details" {% if section.settings.accordion_open_first and forloop.index == 1 %}open{% endif %}>
                  <summary class="footer-block__summary">
                    <h2 class="footer-block__heading">{{ block.settings.heading | default: block.settings.menu.title }}</h2>
                    {% render 'icon-caret' %}
                  </summary>
                  <div class="footer-block__content">
                    <ul class="footer-block__details-content list-unstyled">
                      {%- for link in block.settings.menu.links -%}
                        <li><a href="{{ link.url }}" class="link footer__link">{{ link.title }}</a></li>
                      {%- endfor -%}
                    </ul>
                  </div>
                </details>
              {%- else -%}
                {%- if block.settings.heading != blank -%}
                  <h2 class="footer-block__heading">{{ block.settings.heading }}</h2>
                {%- endif -%}
                <ul class="footer-block__details-content list-unstyled">
                  {%- for link in block.settings.menu.links -%}
                    <li><a href="{{ link.url }}" class="link footer__link">{{ link.title }}</a></li>
                  {%- endfor -%}
                </ul>
              {%- endif -%}
            </div>
            
          {%- when 'contact_info' -%}
            <div class="footer-block grid__item footer-block--contact" {{ block.shopify_attributes }}>
              {%- if block.settings.heading != blank -%}
                <h2 class="footer-block__heading">{{ block.settings.heading }}</h2>
              {%- endif -%}
              <ul class="footer-block__details-content list-unstyled">
                {%- if block.settings.email != blank -%}
                  <li><a href="mailto:{{ block.settings.email }}" class="link footer__link">{% if block.settings.show_icons %}{% render 'icon-email' %}{% endif %} {{ block.settings.email }}</a></li>
                {%- endif -%}
                {%- if block.settings.phone != blank -%}
                  <li><a href="tel:{{ block.settings.phone }}" class="link footer__link">{% if block.settings.show_icons %}{% render 'icon-phone' %}{% endif %} {{ block.settings.phone }}</a></li>
                {%- endif -%}
                {%- if block.settings.whatsapp != blank -%}
                  <li><a href="https://wa.me/{{ block.settings.whatsapp | remove: '+' | remove: ' ' }}" class="link footer__link" target="_blank">{% if block.settings.show_icons %}{% render 'icon-whatsapp' %}{% endif %} {{ block.settings.whatsapp }}</a></li>
                {%- endif -%}
                {%- if block.settings.address != blank -%}
                  <li><span class="footer__link">{% if block.settings.show_icons %}{% render 'icon-map-pin' %}{% endif %} {{ block.settings.address }}</span></li>
                {%- endif -%}
              </ul>
            </div>
        {%- endcase -%}
      {%- endfor -%}
    </div>
  </div>

  {%- if section.settings.newsletter_position == 'bottom' -%}
    {%- render 'footer-newsletter', section: section -%}
  {%- endif -%}

  <div class="footer__content-bottom page-width">
    <div class="footer__content-bottom-wrapper">
      {%- if section.settings.enable_country_selector or section.settings.enable_language_selector -%}
        <div class="footer__column footer__localization">
          {%- if section.settings.enable_country_selector and localization.available_countries.size > 1 -%}
            <localization-form>
              {%- form 'localization', id: 'FooterCountryForm', class: 'localization-form' -%}
                <div class="no-js-hidden">
                  <h2 class="caption-large text-body" id="FooterCountryLabel">{{ 'localization.country_label' | t }}</h2>
                  <div class="disclosure">
                    <button type="button" class="disclosure__button localization-form__select localization-selector link link--text caption-large" aria-expanded="false" aria-controls="FooterCountryList" aria-describedby="FooterCountryLabel">
                      {{ localization.country.name }} ({{ localization.country.currency.iso_code }} {{ localization.country.currency.symbol }})
                      {% render 'icon-caret' %}
                    </button>
                    <div class="disclosure__list-wrapper" hidden>
                      <ul id="FooterCountryList" role="list" class="disclosure__list list-unstyled">
                        {%- for country in localization.available_countries -%}
                          <li class="disclosure__item" tabindex="-1">
                            <a class="link link--text disclosure__link caption-large{% if country.iso_code == localization.country.iso_code %} disclosure__link--active{% endif %} focus-inset" href="#"{% if country.iso_code == localization.country.iso_code %} aria-current="true"{% endif %} data-value="{{ country.iso_code }}">
                              {{ country.name }} <span class="localization-form__currency">({{ country.currency.iso_code }} {{ country.currency.symbol }})</span>
                            </a>
                          </li>
                        {%- endfor -%}
                      </ul>
                    </div>
                  </div>
                  <input type="hidden" name="country_code" value="{{ localization.country.iso_code }}">
                </div>
              {%- endform -%}
            </localization-form>
          {%- endif -%}
        </div>
      {%- endif -%}

      <div class="footer__column footer__column--info">
        {%- if section.settings.payment_enable -%}
          <div class="footer__payment">
            <span class="visually-hidden">{{ 'sections.footer.payment' | t }}</span>
            <ul class="list list-payment" role="list">
              {%- for type in shop.enabled_payment_types -%}
                <li class="list-payment__item">
                  {{ type | payment_type_svg_tag: class: 'icon icon--full-color' }}
                </li>
              {%- endfor -%}
            </ul>
            {%- if section.settings.payment_message != blank -%}
              <p class="footer__payment-message">{{ section.settings.payment_message }}</p>
            {%- endif -%}
          </div>
        {%- endif -%}
        
        <div class="footer__copyright caption">
          <small class="copyright__content">&copy; {{ 'now' | date: "%Y" }}, {{ shop.name | link_to: routes.root_url }}</small>
          {%- if section.settings.show_powered_by -%}
            <small class="copyright__content">{{ powered_by_link }}</small>
          {%- endif -%}
          {%- if section.settings.show_policy -%}
            <ul class="policies list-unstyled">
              {%- for policy in shop.policies -%}
                {%- if policy != blank -%}
                  <li><small class="copyright__content"><a href="{{ policy.url }}">{{ policy.title }}</a></small></li>
                {%- endif -%}
              {%- endfor -%}
            </ul>
          {%- endif -%}
        </div>
      </div>
    </div>
  </div>
</footer>

{% schema %}
{
  "name": "t:sections.footer.name",
  "blocks": [
    {
      "type": "link_list",
      "name": "Menu",
      "settings": [
        {
          "type": "text",
          "id": "heading",
          "default": "Quick links",
          "label": "Heading"
        },
        {
          "type": "link_list",
          "id": "menu",
          "default": "footer",
          "label": "Menu"
        }
      ]
    },
    {
      "type": "brand_information",
      "name": "Brand information",
      "settings": [
        {
          "type": "image_picker",
          "id": "logo",
          "label": "Logo"
        },
        {
          "type": "range",
          "id": "logo_width",
          "min": 50,
          "max": 300,
          "step": 10,
          "default": 100,
          "unit": "px",
          "label": "Logo width"
        },
        {
          "type": "text",
          "id": "heading",
          "label": "Heading"
        },
        {
          "type": "richtext",
          "id": "text",
          "label": "Text"
        },
        {
          "type": "checkbox",
          "id": "show_social",
          "default": true,
          "label": "Show social icons"
        }
      ]
    },
    {
      "type": "contact_info",
      "name": "Contact Information",
      "settings": [
        {
          "type": "text",
          "id": "heading",
          "default": "Contact Us",
          "label": "Heading"
        },
        {
          "type": "text",
          "id": "email",
          "label": "Email"
        },
        {
          "type": "text",
          "id": "phone",
          "label": "Phone"
        },
        {
          "type": "text",
          "id": "whatsapp",
          "label": "WhatsApp Number",
          "info": "Include country code (e.g. +123456789)"
        },
        {
          "type": "text",
          "id": "address",
          "label": "Address"
        },
        {
          "type": "checkbox",
          "id": "show_icons",
          "default": true,
          "label": "Show icons"
        }
      ]
    },
    {
      "type": "trust_benefit",
      "name": "Trust Benefit",
      "limit": 6,
      "settings": [
        {
          "type": "select",
          "id": "icon",
          "label": "Icon",
          "default": "check-mark",
          "options": [
            { "value": "none", "label": "None" },
            { "value": "check-mark", "label": "Check mark" },
            { "value": "truck", "label": "Truck" },
            { "value": "return", "label": "Return" }
          ]
        },
        {
          "type": "text",
          "id": "heading",
          "label": "Heading",
          "default": "Secure Payment"
        },
        {
          "type": "richtext",
          "id": "text",
          "label": "Text"
        }
      ]
    }
  ],
  "settings": [
    {
      "type": "header",
      "content": "Newsletter"
    },
    {
      "type": "select",
      "id": "newsletter_position",
      "label": "Newsletter position",
      "default": "bottom",
      "options": [
        { "value": "top", "label": "Above footer menus" },
        { "value": "bottom", "label": "Below footer menus" },
        { "value": "brand", "label": "Inside brand column" },
        { "value": "hidden", "label": "Hidden" }
      ]
    },
    {
      "type": "text",
      "id": "newsletter_heading",
      "default": "Subscribe to our emails",
      "label": "Heading"
    },
    {
      "type": "header",
      "content": "Trust Row"
    },
    {
      "type": "checkbox",
      "id": "enable_trust",
      "label": "Enable trust row",
      "default": false
    },
    {
      "type": "range",
      "id": "trust_columns_desktop",
      "min": 1,
      "max": 6,
      "step": 1,
      "default": 4,
      "label": "Desktop columns"
    },
    {
      "type": "select",
      "id": "trust_columns_mobile",
      "label": "Mobile columns",
      "default": "2",
      "options": [
        { "value": "1", "label": "1 column" },
        { "value": "2", "label": "2 columns" }
      ]
    },
    {
      "type": "header",
      "content": "Mobile Settings"
    },
    {
      "type": "checkbox",
      "id": "mobile_accordions",
      "default": true,
      "label": "Enable mobile accordions"
    },
    {
      "type": "checkbox",
      "id": "accordion_open_first",
      "default": true,
      "label": "Open first accordion by default"
    },
    {
      "type": "header",
      "content": "Payment Methods"
    },
    {
      "type": "checkbox",
      "id": "payment_enable",
      "default": true,
      "label": "Show payment icons"
    },
    {
      "type": "text",
      "id": "payment_message",
      "label": "Custom payment message"
    },
    {
      "type": "header",
      "content": "Localization & Policies"
    },
    {
      "type": "checkbox",
      "id": "enable_country_selector",
      "default": true,
      "label": "Enable country/region selector"
    },
    {
      "type": "checkbox",
      "id": "enable_language_selector",
      "default": true,
      "label": "Enable language selector"
    },
    {
      "type": "checkbox",
      "id": "show_policy",
      "default": true,
      "label": "Show policy links"
    },
    {
      "type": "checkbox",
      "id": "show_powered_by",
      "default": true,
      "label": "Show Powered by Shopify"
    },
    {
      "type": "header",
      "content": "Layout & Padding"
    },
    {
      "type": "range",
      "id": "columns_desktop",
      "min": 1,
      "max": 5,
      "step": 1,
      "default": 4,
      "label": "Desktop columns"
    },
    {
      "type": "range",
      "id": "padding_top",
      "min": 0,
      "max": 100,
      "step": 4,
      "unit": "px",
      "label": "Desktop Top Padding",
      "default": 36
    },
    {
      "type": "range",
      "id": "padding_bottom",
      "min": 0,
      "max": 100,
      "step": 4,
      "unit": "px",
      "label": "Desktop Bottom Padding",
      "default": 36
    },
    {
      "type": "range",
      "id": "padding_top_mobile",
      "min": 0,
      "max": 100,
      "step": 4,
      "unit": "px",
      "label": "Mobile Top Padding",
      "default": 36
    },
    {
      "type": "range",
      "id": "padding_bottom_mobile",
      "min": 0,
      "max": 100,
      "step": 4,
      "unit": "px",
      "label": "Mobile Bottom Padding",
      "default": 36
    }
  ]
}
{% endschema %}
"""

with open('banana/sections/footer.liquid', 'w') as f:
    f.write(liquid)

