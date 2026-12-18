# University of Zimbabwe Actuarial Society website

Updated 9 December 2026. Includes resources, publications, society history and a confirmation page for non-JavaScript form submissions. Uses locally bundled Inter typography, the 2027 executive board and archived 2026 executive photos, presidential history and LinkedIn links, logos, and the **Courtesy of Huchenjeri Technologies** credit.

## Deploy to Netlify

1. Extract the website ZIP and upload the **`University-of-Zimbabwe-Actuarial-Society` folder containing `index.html`** to your existing Netlify site's Deploys page (or to https://app.netlify.com/drop for a new site).
2. In the Netlify site dashboard, go to **Forms** and enable **form detection** if it is disabled. **Redeploy after enabling**; it does not register new forms retroactively.
3. Confirm the active forms appear under **Forms**: `uzas-volunteer` and `uzas-contact`. Board applications ship closed; the executive form is absent from the published application page.
4. In **Forms > Submission notifications > Add notification > Email notification**, set the destination to `uofzactuarialsociety@gmail.com`, for either all forms or each active form. **This must be done in Netlify's dashboard.** The email address in `assets/config.js` does not configure Netlify notifications.
5. Submit one real *test* application/enquiry on the public deployed URL. Confirm its record appears under **Forms** and the email alert reaches the committee inbox (also check spam). Test the success and error states.
6. Delete test submissions from the dashboard if appropriate. Review Netlify's form submission, spam filtering and billing limits for your plan. Decide who on the University of Zimbabwe Actuarial Society committee can access these student records.

## What the forms do

- **Active volunteer / contact forms (and executive when reopened):** browser validation, honeypot spam control, direct URL-encoded POST to Netlify Forms, in-page success/error confirmation; no email app required. The successful HTTP response confirms that the form service accepted the request; **email notifications require Step 4**.
- If JavaScript is disabled, the HTML form POST is processed by Netlify and uses `/thank-you.html` for the confirmation page.
- **Membership:** still opens prefilled WhatsApp (`+263 71 478 7464`) or email (`uofzactuarialsociety@gmail.com`) and the prospective member must press Send. No membership data is collected on the website.
- **Student receipt emails:** automatic emails **to the applicant** are *not* part of Netlify Forms' basic form setup. The in-page confirmation is automatic. Applicant confirmation emails require a separate email integration/automation.

These Netlify forms only operate when deployed on a Netlify site with form detection enabled. Opening the HTML files from disk cannot process a submission. Static local servers also cannot imitate Netlify Forms. Avoid promising successful delivery without first testing a deployed website. The committee email is public; no private API tokens or other credentials are included.

## Privacy and maintenance

Personal details in applications and enquiries are processed by Netlify for the University of Zimbabwe Actuarial Society. Confirm that the committee is comfortable with Netlify hosting the data and make a formal privacy notice and data-retention policy before launch; obtain appropriate consent. Avoid collecting identity document numbers or financial/health information through these forms.

Past presidents' supplied year ranges, leadership biographies, events and existing LinkedIn links should be verified prior to launch. Inter fonts and their SIL Open Font License are bundled in assets/fonts. This ZIP makes no changes to live Netlify settings or the current deployed site.

## Industry partner logo sources

- [Actuarial Society of Zimbabwe](https://zimbabweactuarialsociety.org.zw/wp-content/uploads/2023/02/cropped-ASZ-.png)
- [Old Mutual Life](https://loa.co.zw/wp-content/uploads/2026/04/old-mutual.png)
- [First Mutual Life](https://www.firstmutual.co.zw/uploads/life/logo/f5234c82-009d-4cee-81d0-5e8d50a8b71d.svg)
- [Life Offices Association of Zimbabwe](https://loa.co.zw/wp-content/uploads/2026/04/LOA-logo.png)
- [Zimnat](https://loa.co.zw/wp-content/uploads/2026/04/Zimnat-Logo.png)
- [ZB Financial Holdings](https://zb.co.zw/sites/default/files/zblogo.png)
- [ZAC Global Actuaries](https://zacglobalact.com/wp-content/uploads/2026/03/zac_global_actuaries.png)
- [Claxon Actuaries International](https://claxonactuaries.co.za/wp-content/uploads/2022/09/claxon-logo-transparent-light.png)
- [Insurance and Pensions Commission](https://ipec.co.zw/wp-content/uploads/2023/05/logo.png)

## Board recruitment: closed by default

The applications page shows “Board applications are closed” and contains no executive form, input fields or submit button. This works with JavaScript disabled. Volunteer and contact forms remain active.

To open a recruitment round, run from the website folder:

```sh
python3 _maintenance/board_applications.py open
```

Before deploying, edit the executive section in `applications.html` to include the announced roles, eligibility and deadline. Then upload the updated website folder to Netlify. There is no automatic opening date. Close recruitment again with:

```sh
python3 _maintenance/board_applications.py closed
```

Redeploy after either change. Form templates are in `_maintenance/board-open.txt` and `board-closed.txt`. The script updates only the executive section and its status link. Keep any enduring form changes in the open template for the next round.

This controls the published website. It does not change the settings of a previously registered Netlify form or stop direct requests to an old form endpoint. If an executive form was registered in a previous deployment, manage its acceptance separately in the Netlify dashboard, preserving any submissions you need. This ZIP does not change the live site until deployed.

## Portraits and history

Brenton Mutetwa’s profile on the homepage and in both board listings uses the 917 × 917 photo embedded on page 18 of Beyond the Numbers. CSS frames the original JPEG. Other portraits and the original posters are preserved.

The homepage, About page and History page now use a simple “Six years of the society” section for 2020–2026. The milestone graphs have been removed. Historical fifth-anniversary event and magazine descriptions remain dated to 2025.


## Typography and social profiles

All twelve pages share the Inter fonts and type scale in assets/styles.css. The five profile links appear in the footer on every page and under Social media on the Contact page. To update a handle, change the relevant profile URL in the HTML files. The downloadable publications and slide decks retain their original typography.
