# 🚀 Admin Panel - Production Deployment Guide

## 📍 How Admin Works After Deployment

### Current Setup (Development)
- **URL**: `http://localhost:3000/admin`
- **Authentication**: Sanity Studio login (requires Sanity account)

### After Deployment (Production)
- **URL**: `https://yourdomain.com/admin`
- **Authentication**: Same Sanity Studio login (requires Sanity account)

## 🔐 Security Layers

### Layer 1: Sanity Authentication (Built-in)
✅ **Already Active** - Sanity Studio requires users to sign in with their Sanity account credentials.

**How it works:**
1. User visits `yourdomain.com/admin`
2. Sanity Studio shows login screen
3. User must sign in with their Sanity account email/password
4. Only users added to your Sanity project can access

**To add users to your Sanity project:**
1. Go to [sanity.io/manage](https://www.sanity.io/manage)
2. Select your project
3. Go to **Members** tab
4. Click **"Invite member"**
5. Enter their email and assign role (Editor/Developer/Viewer)

### Layer 2: Additional Security (Optional)

I've created a `middleware.ts` file with three optional security methods. **Currently disabled** - uncomment the method you prefer:

#### Option A: Basic Password Protection
Adds an extra password layer before Sanity login.

**Setup:**
1. Add to `.env.local` (and production environment):
   ```env
   ADMIN_BASIC_AUTH=admin:your-secure-password
   ```

2. Uncomment Option 1 in `middleware.ts`

3. Users will need to enter: `admin:your-secure-password` when prompted

#### Option B: IP Whitelist
Only allows specific IP addresses to access admin.

**Setup:**
1. Add to `.env.local` (and production environment):
   ```env
   ADMIN_ALLOWED_IPS=123.456.789.0,987.654.321.0
   ```

2. Uncomment Option 2 in `middleware.ts`

#### Option C: Secret Token in URL
Requires a secret token in the URL to access admin.

**Setup:**
1. Add to `.env.local` (and production environment):
   ```env
   ADMIN_SECRET_TOKEN=your-super-secret-token-12345
   ```

2. Uncomment Option 3 in `middleware.ts`

3. Access admin via: `yourdomain.com/admin?token=your-super-secret-token-12345`

## 📋 Step-by-Step: Setting Up Admin for Production

### Step 1: Deploy Your Website
Deploy to Vercel, Netlify, or your hosting provider.

### Step 2: Set Environment Variables
Add these to your hosting platform's environment variables:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your_api_token

# Optional: Add if using middleware security
ADMIN_BASIC_AUTH=admin:password
# OR
ADMIN_ALLOWED_IPS=your.ip.address
# OR
ADMIN_SECRET_TOKEN=your-secret-token
```

### Step 3: Configure CORS in Sanity
1. Go to [sanity.io/manage](https://www.sanity.io/manage)
2. Select your project
3. Go to **API** → **CORS origins**
4. Add your production domain: `https://yourdomain.com`
5. Check **"Allow credentials"**

### Step 4: Add Team Members
1. Go to **Members** tab in Sanity
2. Click **"Invite member"**
3. Enter email addresses of people who need admin access
4. Assign role: **Editor** (for content management)

### Step 5: Access Admin Panel
1. Visit: `https://yourdomain.com/admin`
2. Sign in with Sanity account credentials
3. Start managing content!

## 🔑 Who Can Access Admin?

### Current Setup (Sanity Authentication Only)
- ✅ Anyone with a Sanity account added to your project
- ✅ They must know the URL: `yourdomain.com/admin`
- ✅ They must sign in with their Sanity credentials

### With Additional Security (If Enabled)
- ✅ Must pass middleware security (password/IP/token)
- ✅ Must have Sanity account added to project
- ✅ Must sign in with Sanity credentials

## 💡 Recommended Setup

**For Most Use Cases:**
- ✅ **Sanity authentication only** (current setup)
- ✅ Add team members through Sanity dashboard
- ✅ No additional middleware needed

**For Extra Security:**
- ✅ Enable **Option C: Secret Token** in middleware
- ✅ Share URL: `yourdomain.com/admin?token=secret-token`
- ✅ Only people with the token can access

## 🛡️ Best Practices

1. **Limit Sanity Project Members**
   - Only add people who need admin access
   - Use **Editor** role for content managers
   - Use **Viewer** role for read-only access

2. **Use Strong Passwords**
   - For Sanity accounts
   - For middleware tokens (if enabled)

3. **Monitor Access**
   - Check Sanity project activity logs
   - Review who has access regularly

4. **Backup Content**
   - Sanity automatically backs up content
   - Export important data regularly

## 🆘 Troubleshooting

**Can't access admin after deployment?**
- ✅ Check environment variables are set correctly
- ✅ Verify CORS is configured in Sanity
- ✅ Ensure user is added to Sanity project members
- ✅ Check browser console for errors

**Sanity login not working?**
- ✅ Verify Sanity project ID is correct
- ✅ Check user is added to project members
- ✅ Try resetting Sanity account password

**Middleware blocking access?**
- ✅ Check environment variables are set
- ✅ Verify IP address (if using IP whitelist)
- ✅ Check token matches (if using secret token)

## 📞 Support

For Sanity-specific issues:
- [Sanity Documentation](https://www.sanity.io/docs)
- [Sanity Community](https://slack.sanity.io/)

---

**Your admin panel is ready for production!** 🎉

Just deploy, set environment variables, and access at `yourdomain.com/admin`

