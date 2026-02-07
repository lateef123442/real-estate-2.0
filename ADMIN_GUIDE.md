# Admin Dashboard User Guide

## Login Access

**URL:** `http://localhost:3000/admin/login`  
**Default Credentials:**
- Email: `admin@realestate.com`
- Password: `Admin@123456`

**⚠️ IMPORTANT:** Change your password immediately after first login!

## Dashboard Overview

The admin dashboard provides complete control over your real estate platform.

### Main Features

1. **Dashboard Home** - Overview of statistics and recent activity
2. **Properties Management** - Add, edit, delete properties
3. **Agents Management** - Manage your team of agents
4. **Leads Management** - Track and manage customer inquiries

---

## Properties Management

### Adding a New Property

1. Navigate to **Admin > Properties**
2. Click **"Add New Property"** button
3. Fill in the required information:
   - **Title:** Property headline
   - **Description:** Detailed property description
   - **Property Type:** House, Apartment, Villa, etc.
   - **Status:** For Sale, For Rent, Sold, Rented
   - **Price:** In Nigerian Naira
   - **Location:**
     - Full address
     - City
     - State
     - Zip code (optional)
   - **Features:**
     - Number of bedrooms
     - Number of bathrooms
     - Total area (in sqft or sqm)
     - Parking spaces
     - Year built
   - **Amenities:** Select applicable amenities
   - **Agent:** Assign a responsible agent
   - **Featured:** Mark as featured property
4. **Upload Images:**
   - Click "Choose Files" or drag & drop
   - Upload up to 10 images
   - Supported formats: JPG, PNG, GIF, WEBP
   - Max size: 5MB per image
5. Click **"Create Property"**

### Editing a Property

1. Go to Properties list
2. Click **"Edit"** button on the property
3. Update desired fields
4. Add/remove images if needed
5. Click **"Update Property"**

### Deleting a Property

1. Click **"Delete"** button on the property
2. Confirm deletion
3. Property and associated images will be permanently removed

### Search & Filter

- Use the search bar to find properties by title or description
- Filter by:
  - Property Type
  - Status
  - Price Range
  - Location

---

## Agents Management

### Adding a New Agent

1. Navigate to **Admin > Agents**
2. Click **"Add New Agent"**
3. Enter agent details:
   - Full name
   - Email address
   - Phone number
   - WhatsApp number (for contact integration)
   - Specialization (e.g., Residential, Commercial)
   - Biography (up to 500 characters)
   - Years of experience
   - Properties sold count
4. Upload agent photo (optional)
5. Add social media links (optional)
6. Click **"Create Agent"**

### Editing an Agent

1. Find the agent in the list
2. Click **"Edit"**
3. Update information
4. Click **"Update Agent"**

### Deleting an Agent

**Note:** You cannot delete an agent who has assigned properties. Reassign those properties first.

1. Click **"Delete"** on agent with no properties
2. Confirm deletion

---

## Leads Management

Leads are potential customers who have expressed interest in properties.

### Lead Information

Each lead contains:
- Contact information (name, email, phone)
- Property of interest
- Message from the customer
- Lead status
- Source (Website, WhatsApp, Phone, etc.)
- Assigned agent

### Lead Statuses

- **New:** Fresh inquiry, not yet contacted
- **Contacted:** Initial contact made
- **Qualified:** Serious buyer/renter
- **Converted:** Successfully closed
- **Closed:** No longer active

### Managing Leads

1. **View Lead Details:**
   - Click on any lead to see full information
   - View property they're interested in
   - See conversation history

2. **Update Lead Status:**
   - Open lead details
   - Select new status from dropdown
   - Click "Update"

3. **Assign to Agent:**
   - Select agent from dropdown
   - Agent will be notified (if email is configured)

4. **Add Notes:**
   - Click "Add Note"
   - Enter conversation details or reminders
   - Notes are timestamped and show who added them

5. **Delete Lead:**
   - Click "Delete" button
   - Confirm deletion

### Lead Statistics

The dashboard shows:
- Total leads
- New leads (requiring attention)
- Qualified leads
- Conversion rate
- Leads by source
- Leads by type

---

## Best Practices

### Property Listings

1. **High-Quality Images:**
   - Use professional photos
   - Show different angles
   - Include interior and exterior shots
   - First image is most important (thumbnail)

2. **Detailed Descriptions:**
   - Highlight unique features
   - Mention nearby amenities
   - Be honest and accurate
   - Use proper grammar

3. **Accurate Pricing:**
   - Research market rates
   - Update regularly
   - Be competitive

4. **Complete Information:**
   - Fill all fields
   - Don't leave important details blank
   - Keep information current

### Lead Management

1. **Quick Response:**
   - Contact new leads within 24 hours
   - Update status after each interaction

2. **Regular Follow-ups:**
   - Add notes after each contact
   - Set reminders for callbacks
   - Don't let leads go cold

3. **Proper Assignment:**
   - Assign leads to appropriate agents
   - Consider agent specialization
   - Balance workload

### Agent Profiles

1. **Professional Information:**
   - Use professional headshots
   - Write compelling bios
   - Keep contact info updated
   - Showcase achievements

2. **Social Media:**
   - Link active professional accounts
   - Ensure profiles are current

---

## Security Tips

1. **Strong Passwords:**
   - Use at least 8 characters
   - Mix letters, numbers, symbols
   - Don't reuse passwords
   - Change regularly

2. **Account Security:**
   - Don't share login credentials
   - Log out after use
   - Be careful on public computers

3. **Data Protection:**
   - Verify information before deletion
   - Backup important data
   - Handle customer info responsibly

---

## Troubleshooting

### Can't Upload Images
- Check file size (max 5MB)
- Ensure file format is supported
- Try a different browser
- Check internet connection

### Property Not Appearing
- Ensure "Active" status is enabled
- Check if agent is assigned
- Refresh the page
- Clear browser cache

### Can't Delete Agent
- Verify agent has no assigned properties
- Reassign properties to another agent first
- Contact support if issue persists

### Lead Not Updating
- Ensure all required fields are filled
- Check internet connection
- Try refreshing the page

---

## Getting Help

If you encounter issues:

1. Check this guide first
2. Review the main README.md for technical details
3. Contact technical support:
   - Email: support@realestatepro.com
   - Phone: +234 800 123 4567

---

## Keyboard Shortcuts

- **Ctrl/Cmd + S:** Save (when editing)
- **Esc:** Close modals
- **Ctrl/Cmd + F:** Search (in lists)

---

**Last Updated:** February 2026  
**Version:** 1.0.0
