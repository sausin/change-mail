# Choosing the new address

An address like `name@provider.com` ties every account to that provider. Moving from one provider's domain to another repeats the problem.

**An address on a domain the user owns ends it.** With `me@their-domain.com`, any mail provider can host the mailbox. Switching provider later means changing a DNS record, and no account has to be touched again.

If the user is interested:

1. Register a domain with a well-known registrar, usually around 10 to 20 dollars a year. Turn on auto-renew: if it lapses, someone else can buy it and receive the mail, including password resets.
2. Pick a mail host that supports custom domains. Most paid plans do.
3. Add the MX, SPF, DKIM and DMARC records the host gives them. Test sending and receiving.
4. **Do not put the registrar account or the mail host's recovery address on the same domain.** If the domain breaks, they need another way in.

The trade-off: they are now responsible for renewing a domain. For someone who will not keep up with that, a good provider's address is the safer choice. Say so, and respect the answer.
