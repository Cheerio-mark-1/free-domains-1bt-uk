addSubDomain({
    description: "this is the just normal sub domain to learn the process the deployment and enagement with hosting providers and server like render/vercel etc",
    domain: '1bt.uk', // aka "root-domain". select between '1bt.uk' and 'is-an.app'
    subdomain: 'lumina', // desired subdomain name
    owner: {
      repo: "https://github.com/Cheerio-mark-1/free-domains-1bt-uk",
      email: "cheerio@devildesk.anonaddy.com"
    },
    record: {
      NS: [
        "freedns1.registrar - servers.com",
        "freedns2.registrar - servers.com",
        "freedns3.registrar - servers.com",
        "freedns4.registrar - servers.com",
        "freedns5.registrar - servers.com"
  
      ]
    }
  
})