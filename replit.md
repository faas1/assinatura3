# Contract Signing App with GOV.BR Auth

## Overview
Full-stack contract signing application with Brazilian GOV.BR authentication, customizable branding, and Supabase backend with header navigation pages.

## Recent Changes (December 18, 2025)

### Header Navigation Restructured
- ✅ Created 3-tab navigation header
- ✅ Tab 1: "Contratos Criados" - Lists all created contracts with status and copy URL
- ✅ Tab 2: "Dados Cliente" - Client data (Name, CPF, Email, Phone) with GOV.BR integration
- ✅ Tab 3: "Contrato" - Contract settings, customizations, and content management
- ✅ Each tab contains relevant fields organized by function
- ✅ Logo upload, size/position controls, colors, fonts, footer text in Tab 3
- ✅ Client information and GOV.BR data in Tab 2
- ✅ Contract list view in Tab 1

### Logo Upload & Customization (Previous)
- ✅ File upload for logo (base64 encoding)
- ✅ Logo size controls (small: 100px, medium: 200px, large: 300px)
- ✅ Logo position controls (left, center, right)
- ✅ All 9 customization fields saving to Supabase

## Project Architecture

### Frontend (React + Vite)
- `/client/src/pages/Admin.tsx` - Main admin interface with 3-tab navigation
  - Tab 1: Contract list view
  - Tab 2: Client data input (GOV.BR related)
  - Tab 3: Contract customizations and content
- `/client/src/config/branding.ts` - Brand configuration
- Components: Radix UI + Tailwind CSS

### Backend (Express + TypeScript)
- `/server/routes.ts` - API endpoints for contracts
- `/server/storage.ts` - Supabase integration layer
- `/server/supabase.ts` - Supabase client initialization

### Database (Supabase/PostgreSQL)
- `contracts` table with 16+ fields including customizations
- Customization fields: logo_url, logo_size, logo_position, primary_color, secondary_color, font_family, font_size, company_name, footer_text

## User Preferences
- Portuguese language UI
- Supabase as primary database
- Customizations as structured fields (not embedded)
- Real file uploads for logo
- 3-page navigation: Contratos Criados, Contrato (with personalizations), Dados Cliente

## Navigation Pages
1. **Contratos Criados** - View all created contracts
   - Client name, protocol number, company name
   - Status badge (Pending/Signed)
   - Copy URL button for each contract

2. **Dados Cliente** - Client information related to GOV.BR
   - Full Name (required)
   - CPF (required, with formatting)
   - Email (required, with validation)
   - Phone (optional, with formatting)

3. **Contrato** - Contract settings and customizations
   - Personalizações: Logo, colors, fonts, company name, footer
   - Conteúdo: Title, clauses (add/remove functionality)

## Testing Status
- ✅ 5 contracts created with different customizations
- ✅ All 3 tabs functional
- ✅ Logo upload working (small/medium/large, left/center/right)
- ✅ Multiple color/font combinations tested
- ✅ Supabase integration verified
- ✅ GOV.BR auth flow functional

## Required SQL for Supabase
If not yet executed, run in Supabase SQL Editor:
```sql
ALTER TABLE contracts ADD COLUMN IF NOT EXISTS logo_size VARCHAR(20) DEFAULT 'medium';
ALTER TABLE contracts ADD COLUMN IF NOT EXISTS logo_position VARCHAR(20) DEFAULT 'center';
```

## Deployment Status
- ✅ Local development working with new 3-tab layout
- ✅ All routes functional
- ✅ Customizations saving correctly
- Ready for production deployment
