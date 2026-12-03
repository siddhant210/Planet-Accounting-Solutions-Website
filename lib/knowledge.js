// Planet AI knowledge base, added to the AI's instructions in lib/assistant.js.
// Sources: TallyHelp FAQ (help.tallysolutions.com/faq) and our own Planet Cloud Services FAQ.
// Written in our own words. Edit freely: anything here is what Planet AI "knows".

// ---------- Planet Cloud Services (our own Tally-on-cloud, NOT Tally's official "TallyPrime Cloud Access") ----------
export const planetCloudFaq = `
PLANET CLOUD SERVICES FAQ (our own Tally-on-Cloud hosting; different from Tally's official TallyPrime Cloud Access on Oracle Cloud):
- How it works: you open it in a web browser and log in; a remote session opens where you start Tally and work as on your own PC, from anywhere, 24x7.
- Security: runs in a robust, hardened Windows server environment that protects Tally and your data from viruses, malware and ransomware; all servers sit behind a firewall; users have no direct access to the Tally data files (only admins do); the connection is encrypted with SSL.
- Licence: you use your own Tally licence (we do not include one). Silver and Gold licences both work and are managed exactly as on a local computer. Multi-user access needs a TallyPrime Gold (multi-user) licence; a single-user Silver licence cannot be shared by many users.
- Features: unlimited usage, scalable users, flexible upgrades, barcode printing, third-party app support, dedicated account management and backups.
- Customisations / TDLs: supported, added the same way as on a local computer. We recommend testing your TDLs with our support team before you subscribe.
- How to subscribe: call or WhatsApp us; our sales team explains plans and pricing, and our implementation team sets it up and supports you.
- Pricing: on request, depends on users and data size. Do not quote a number.
`;

// ---------- TallyPrime help (summarised from TallyHelp FAQ) ----------
export const tallyFaq = `
TALLYPRIME HELP FAQ (summarised from help.tallysolutions.com/faq). Give the steps briefly; suggest taking a backup before any repair; offer our support team for hands-on help.

IMPORT DATA (Excel):
- Only horizontal (row-wise) Excel layouts can be mapped; vertical layouts for price lists or payroll are not supported.
- Import does not round amounts automatically: add a rounding/round-off ledger column (ledger name, amount, Dr/Cr) to the file and map it.
- Bank transactions cannot be imported from Excel.
- "Voucher totals do not match": debit and credit totals of each voucher in the file must be equal.
- Imported vouchers landing in GSTR "Uncertain Transactions" usually lack party GSTIN/state/address details: include complete party details in the file.

GST (GSTR-1 / GSTR-3B):
- Uncertain transactions are fixed by updating the missing item: party GST details, tax ledger, taxability type, HSN/SAC or tax rate. Fix party-wise, with Multi Alter, by ledger/stock item, or voucher by voucher.
- "Marked for Deletion on Portal": happens when GSTIN, party, GST amount or voucher number changed, or the voucher was deleted after upload. Correct the cause and re-upload.
- Duplicate voucher/document numbers: renumber the voucher or change numbering in the voucher type.
- "File could not be uploaded": take a backup, update to the latest TallyPrime release, correct masters and read the error report (common causes: invalid UQC, inactive GSTIN, wrong state code, HSN mismatch, missing invoice number, IGST vs CGST/SGST conflict, invoice date before registration).

E-INVOICE:
- Duplicate IRN error: if within 72 hours use Get IRN Info to fetch it; otherwise record the voucher with a new number, remove the old IRN and regenerate, or issue a credit note.
- Cancel an e-invoice: mark it for cancellation in the e-Invoice voucher register, then send it from the Exchange menu (within 24 hours of generation).

E-WAY BILL:
- Enable e-Way Bill in the company GST details (F11); then it can be generated while saving the invoice.
- For debit/credit notes, journals or POS vouchers, use Exchange (Alt+Z) > Send for e-Way Bill.
- Distance between pincodes: in Release 3.0+ press Alt+L in e-Way Bill details to fetch it (Release 5.1+ fills blanks automatically); enter whole numbers only.
- Cancel within 24 hours of generation (only if goods not yet moved); deleting the voucher in TallyPrime does NOT cancel the e-Way Bill.
- Validity can be extended before expiry or within 8 hours after expiry.
- Login problems: type credentials manually (copy-paste can add hidden characters), check the GSTIN set in F11, select Tally as GSP, then F1 > Troubleshooting > Reset e-Way Bill Login. A login session lasts about 6 hours.
- Forgot API user password: there is no reset; freeze that API user on the portal and create a new one.
- No OTP: the mobile number must match the one registered on the GST portal.
- Online e-Invoice and e-Way Bill need an active TSS; without TSS only offline JSON export works. Educational mode cannot export.
- GSTIN blocked for e-Way Bill: happens after 2+ consecutive GSTR-3B non-filings; filing the returns unblocks it (usually from the next day).
- Service status: status.tallysolutions.com.

LICENSING:
- Activate a new licence from the TallyPrime startup screen (single-site or multi-site).
- Check licence / TSS validity: F1 (Help) > Settings > License > Manage License.
- TSS renewed but expiry not updated: F1 > Settings > License > Manage License > F5 (Update), then enter Tally.NET credentials.
- Move licence to another computer: surrender it on the old computer first; if not possible, reactivate on the new one and choose surrender-and-reactivate.
- No need to surrender before an OS upgrade: reactivate after the upgrade.
- Licence went to Educational mode: the computer must connect to the internet at least once every 30 days; check the Tally Gateway Server name/IP; on client PCs check the network connection to the licence server. Wi-Fi drops can cause it: wired LAN is recommended. VPN access to a licence is not supported.
- Use a Silver licence from another PC on the network: close TallyPrime on the licensed PC, then on the other PC F1 > Settings > License > Manage License > F4 (Use License From Network) > configure manually with that PC's name/IP and port.
- Forgot Tally.NET password: F1 > Settings > Manage License > Alt+R (Reset Password), or use Forgot password on the Tally customer portal.
- Silver to Gold upgrade: through the Tally Customer Hub, or simply ask us (your Tally partner) and pay the difference.
- Tally.ERP 9 licence works in TallyPrime with a valid TSS. Tally.ERP 9 is no longer sold.
- Allow TallyPrime through Windows Firewall if the licence or connected services fail.

ACCOUNTING AND INVENTORY:
- Reuse a deleted voucher number: Ctrl+I > Select Unused Voucher Nos.
- Opening balance difference in Trial Balance: usually from manual opening entries, data split or imports; correct ledger opening balances.
- Masters (ledgers, items, groups, units, godowns) cannot be deleted while used in vouchers, BOMs or other masters.
- A unit of measure cannot be altered after use; decimal places can be increased any time but reduced only if unused.
- Negative godown balance usually means the wrong godown or batch was selected in a voucher.
- Manual opening/closing stock: disable inventory integration, use a Stock-in-Hand ledger and set closing stock in the ledger.

ERRORS AND DATA:
- Memory Access Violation (MAV) when opening TallyPrime: often a faulty printer driver or corrupted data. Try: restart the Print Spooler service, set "Load companies on startup" to No, check the company's Manager.900 file, disable TDL add-ons, then repair the data.
- MAV while loading a company or splitting data: usually data corruption: restore a backup or run repair (advanced repair if simple repair fails).
- MAV while printing: check the printer is online, try another printer, or reinstall the printer driver.
- Error Code 0 on opening a company: TranMgr.900 file is 1 KB (damaged): restore an earlier backup.
- Error Code 32: files locked by antivirus/ransomware protection or backup software: exclude the TallyPrime data folder.
- "Unable to read message for update": damaged TMESSAGE.TSF in the data folder; delete it if 0-1 KB, otherwise move it out.
- Record insertion failure / "data files damaged": take a backup, update to the latest release, then repair (Alt+Y > Repair).
- Migrate data to Release 3.0 or later: Alt+Y (Data) > Migrate. Update all client and server PCs to the same release.
- Data not visible on another PC in a shared setup: usually Windows sharing/domain settings: share the data folder with access rights and turn off password-protected sharing.

When a problem needs hands-on help (data repair, licence issues, corrupted data), recommend our Tally Data Recovery service or support team.
`;
