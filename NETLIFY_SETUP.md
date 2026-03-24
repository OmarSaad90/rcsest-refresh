# Netlify Setup & Domain Connection Guide

## Part 1: Deploy to Netlify

### Initial Deployment

1. **Push to GitHub** (if not already done):
   ```bash
   git add .
   git commit -m "Add Web3Forms contact form"
   git push
   ```

2. **Connect to Netlify**:
   - Go to https://app.netlify.com/
   - Click **"Add new site"** → **"Import an existing project"**
   - Connect your GitHub repository
   - Build settings (should auto-detect):
     - **Build command:** `npm run build`
     - **Publish directory:** `dist`
   - Click **"Deploy site"**

3. **Add Web3Forms Environment Variable**:
   - Go to **Site settings** → **Environment variables**
   - Click **"Add a variable"**
   - Key: `VITE_WEB3FORMS_ACCESS_KEY`
   - Value: [Your Web3Forms access key]
   - Click **"Save"**
   - **Trigger redeploy** for changes to take effect

---

## Part 2: Connect Custom Domain (rcsest.ca)

### Important: Email Safety

**What we're changing:** Website DNS (A/CNAME records)
**What we're NOT touching:** Email DNS (MX records)
**Result:** Website moves to Netlify, email stays exactly where it is ✅

### Step 1: Add Domain to Netlify

1. In Netlify dashboard, go to **Domain settings**
2. Click **"Add a domain"**
3. Enter: `rcsest.ca`
4. Netlify will give you DNS instructions

### Step 2: Update DNS Records

You'll need to update DNS where the domain is registered (GoDaddy, Namecheap, etc.)

#### Option A: Netlify DNS (Recommended - Easiest)

1. Netlify will show you nameservers like:
   ```
   dns1.p01.nsone.net
   dns2.p01.nsone.net
   dns3.p01.nsone.net
   dns4.p01.nsone.net
   ```

2. **Before changing nameservers**, copy existing MX records:
   - Log into domain registrar (GoDaddy/Namecheap/etc)
   - Go to DNS settings
   - **Screenshot or write down ALL MX records**
   - Example format:
     ```
     MX  @  mail.example.com  Priority: 10
     MX  @  mail2.example.com Priority: 20
     ```

3. Change nameservers to Netlify's nameservers

4. **After nameservers update** (wait 5-10 minutes):
   - Go to Netlify DNS settings
   - Re-add the MX records you copied
   - This keeps email working

#### Option B: Keep Current DNS Provider

If you want to keep DNS at current registrar:

1. Add these records to your DNS:
   ```
   Type: A
   Name: @
   Value: 75.2.60.5
   TTL: Auto or 3600

   Type: CNAME
   Name: www
   Value: [your-netlify-site].netlify.app
   TTL: Auto or 3600
   ```

2. **DO NOT touch any MX records**

3. **DO NOT delete any MX records**

### Step 3: Add www Redirect (Optional)

In Netlify, go to **Domain settings** and add:
- Primary domain: `rcsest.ca`
- Redirect: `www.rcsest.ca` → `rcsest.ca`

### Step 4: Enable HTTPS

Netlify automatically provisions SSL certificate (may take a few minutes)

---

## Part 3: Verify Everything Works

### Website Checklist:
- ✅ Site loads at `https://rcsest.ca`
- ✅ Site loads at `https://www.rcsest.ca` (redirects to non-www)
- ✅ HTTPS is enabled (green padlock)
- ✅ Contact form sends emails

### Email Checklist:
- ✅ Client can still **receive** emails at john@rcsest.ca
- ✅ Client can still **send** emails from john@rcsest.ca
- ✅ No email bounces or errors

**Test email:** Send a test email to john@rcsest.ca before and after DNS change to confirm it still works.

---

## DNS Propagation Time

- DNS changes can take **0-48 hours** to fully propagate worldwide
- Usually happens within **1-4 hours**
- Use https://dnschecker.org/ to check propagation status

---

## Common Issues & Solutions

### "DNS Not Configured" on Netlify
- **Wait:** DNS propagation can take time
- **Check:** Make sure you added the correct A/CNAME records
- **Verify:** Use `nslookup rcsest.ca` in terminal to check DNS

### Email Stops Working
- **Most likely:** MX records were deleted during DNS change
- **Solution:** Re-add MX records (this is why you copied them!)
- **Check:** Use https://mxtoolbox.com/ to verify MX records

### Site Shows Old Content
- **Clear browser cache:** Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
- **Check DNS:** Use incognito/private browsing mode

### Contact Form Not Working After Deploy
- **Check:** Environment variable is set in Netlify
- **Fix:** Add `VITE_WEB3FORMS_ACCESS_KEY` in Netlify settings
- **Redeploy:** Trigger new deployment after adding variable

---

## Current Email Setup

The client's email (john@rcsest.ca) is currently hosted at: [TO BE DETERMINED]

Common email providers and their MX records:
- **Google Workspace:** `ASPMX.L.GOOGLE.COM`
- **Microsoft 365:** `*.mail.protection.outlook.com`
- **GoDaddy Email:** `mailstore1.secureserver.net`
- **Namecheap:** `*.registrar-servers.com`

Check the current MX records BEFORE making any DNS changes!

---

## Support

- **Netlify Docs:** https://docs.netlify.com/
- **Netlify Support:** https://www.netlify.com/support/
- **DNS Help:** Most domain registrars have 24/7 chat support
