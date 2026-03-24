# Web3Forms Setup Guide

## Step 1: Create Web3Forms Account (2 minutes)

1. Go to **https://web3forms.com/**
2. Click **"Get Started Free"**
3. Sign up with **YOUR email** (for testing first)
4. Verify your email

## Step 2: Get Your Access Key

1. After logging in, you'll see your **Access Key** on the dashboard
2. Copy the access key (looks like: `a1b2c3d4-1234-5678-abcd-1234567890ab`)

## Step 3: Add Access Key to Your Project

1. Open the `.env` file in the project root
2. Replace `your_access_key_here` with your actual access key:
   ```
   VITE_WEB3FORMS_ACCESS_KEY=a1b2c3d4-1234-5678-abcd-1234567890ab
   ```
3. Save the file

## Step 4: Test the Form

1. Start the dev server: `npm run dev`
2. Go to the Contact page
3. Fill out the form and submit
4. Check **YOUR email** - you should receive the form submission!

## Step 5: Switch to Client's Email (When Ready)

When you're ready to go live with the client's email:

1. Log into **https://web3forms.com/**
2. Go to **Settings** or **Profile**
3. Change the email address to: **john@rcsest.ca**
4. Save

**That's it!** No code changes needed. All future form submissions will go to the client's email.

The client doesn't need to:
- ❌ Sign up for anything
- ❌ Verify anything
- ❌ Click any confirmation links
- ❌ Do ANYTHING

You control everything from your Web3Forms account!

## Step 6: Netlify Deployment

When deploying to Netlify, add the environment variable:

1. Go to Netlify Dashboard → Your Site → **Site settings**
2. Click **Environment variables**
3. Add new variable:
   - **Key:** `VITE_WEB3FORMS_ACCESS_KEY`
   - **Value:** Your access key
4. Redeploy the site

## Email Format

The client will receive emails that look like:

```
From: RCSest Website Contact Form
Subject: New Contact Form Submission from [Name]

Name: [Name]
Email: [Email]
Phone: [Phone]
Company: [Company]
Service: [Service]
Message: [Message]
```

## Features Included

✅ Spam filtering (built into Web3Forms)
✅ Email notifications instantly
✅ Clean, professional email format
✅ No "Powered by" branding in emails (unlike some services)
✅ 250 submissions/month free (more than enough)
✅ Form validation before sending
✅ Loading states and error handling
✅ Success message after submission

## Troubleshooting

**Form not sending?**
- Check that `.env` file has your access key
- Restart dev server after adding the key
- Check browser console for errors

**Not receiving emails?**
- Check spam folder
- Verify email address in Web3Forms dashboard
- Check Web3Forms dashboard for submission logs

**On Netlify:**
- Make sure environment variable is set in Netlify dashboard
- Redeploy after adding environment variable

## Support

Web3Forms has great support if you need help:
- Documentation: https://docs.web3forms.com/
- Support: support@web3forms.com
