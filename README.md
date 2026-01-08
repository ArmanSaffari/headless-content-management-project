# Strapi-Based CMS

A comprehensive content management system built with Strapi v5, featuring multi-language support, dynamic content types, and advanced content management capabilities.

## Features

### Content Management
- **Multi-language Support**: Full i18n support with English and French Canadian locales
- **Dynamic Content Types**: Pages, articles, press releases, courses, events, and books
- **Draft & Publish Workflow**: Built-in content versioning with archive system
- **Content Archiving**: Automatic archiving of published versions before updates
- **Hierarchical Pages**: Parent-child page relationships with nested routing
- **Soft Delete**: Content can be soft-deleted and restored

### Content Types
- **Pages**: Dynamic pages with customizable blocks and hierarchical structure
- **Articles**: Blog posts with categories, authors, and rich content blocks
- **Events**: Event management with JLive integration, sessions, and ticket types
- **Courses**: Educational content with media and external resources
- **Press**: Press releases and media coverage
- **Books**: Library management with categories, genres, and metadata
- **Materials**: Digital resources with detailed metadata
- **Donation Campaigns**: Fundraising campaigns with goal tracking

### Dynamic Components
- Rich Text Editor
- Media Galleries & Sliders
- Video Embeds
- Timelines
- Accordions
- Call-to-Action Blocks
- Custom HTML
- Forms with Validation
- Carousels
- Multi-column Layouts
- Widgets

### Advanced Features
- **Search System**: Fuse.js-powered full-text search across multiple content types
- **Form Builder**: Dynamic forms with validation, captcha, and submission handling
- **E-commerce**: Shopping cart, orders, and payment processing
- **Event Integration**: JLive API integration for external event synchronization
- **Media Management**: Custom media library with folders, tags, and asset organization
- **SEO Optimization**: Built-in SEO components and metadata management
- **Email System**: Nodemailer integration with customizable templates
- **Mailchimp Integration**: Newsletter subscription management
- **User Management**: Patron system with subscriptions and authentication
- **Magic Links**: Passwordless authentication via email tokens

### API Features
- RESTful API endpoints for all content types
- Custom controllers for complex operations
- Route-based page retrieval
- Related content suggestions
- Sibling page navigation
- Search with pagination and filtering
- Content cloning and duplication

### Developer Features
- TypeScript support
- Postman collections included
- Seed scripts for example data
- Search reindexing utilities
- Custom middleware and policies
- Extensible plugin architecture

## Tech Stack

- **Framework**: Strapi v5.26.0
- **Database**: SQLite (development), MySQL/PostgreSQL (production)
- **Search**: Fuse.js
- **Email**: Nodemailer
- **Validation**: AJV
- **Date Handling**: Day.js
- **Frontend**: React 18

## Prerequisites

- Node.js >= 18.0.0 <= 22.x.x
- npm >= 6.0.0

## Installation

```bash
npm install
```

## Configuration


## Development

Start the development server with auto-reload:

```bash
npm run develop
```

The admin panel will be available at `http://localhost:1337/admin`

## Production

Build the admin panel:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

## Scripts

- `npm run develop` - Start development server
- `npm run build` - Build admin panel
- `npm run start` - Start production server
- `npm run seed:example` - Seed database with example data
- `npm run reindex:search` - Reindex search database

## API Documentation

API documentation is available through the Strapi Documentation plugin at `/documentation` when enabled.

Postman collections are included:
- `JLive_Events_API.postman_collection.json`
- `Media_API.postman_collection.json`

## Project Structure

```
├── config/              # Configuration files
├── data/                # Seed data and assets
├── public/              # Public assets
├── scripts/             # Utility scripts
├── src/
│   ├── admin/          # Admin panel customization
│   ├── api/            # API endpoints and content types
│   ├── components/     # Reusable components
│   ├── extensions/     # Plugin extensions
│   ├── middlewares/    # Custom middleware
│   ├── policies/       # Access control policies
│   └── utils/          # Utility functions
└── types/              # TypeScript definitions
```

## License

Private

## Support

For support and questions, please contact the development team.
