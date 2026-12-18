/*
  Example campaign. Open: campaign.html?c=example-flaminal-webinar
  Copy this file to start a new campaign. Rules: see CLAUDE.md.
*/
const CAMPAIGN = {
  name: 'Webinar: burns in children',
  brand: 'flaminal',               // flen | flaminal | flamigel | flamigelrt
  note: 'example campaign',

  emails: [
    {
      name: 'Invitation',
      subject: 'Live webinar: treating burns in children',
      preview: 'Forty-five minutes with our Medical team, and your questions answered live.',
      send: '3 weeks before the webinar',
      mods: () => [
        hero({ v: 'photo', img: 'ph-doctor.jpg', k: 'Live webinar', t: 'Treating burns in children, step by step', p: ['Forty-five minutes on the first days of care, dressing choice and pain, with time for your questions.'], b: [{ t: 'Register for free' }, { t: 'See the programme' }] }),
        list({ rows: [['cal', 'Date', '<em>[date]</em>'], ['clock', 'Time', '<em>[time]</em>, 45 minutes'], ['screen', 'Where', 'Online, the link comes with your confirmation']] }),
        text({ t: 'What you will take away', p: ['How to assess a partial thickness burn in a child, when to refer, and how to keep dressing changes short and calm.'] }),
        cards({ cols: 2, ratio: '4:5', t: 'Your speakers', items: [{ img: 'spk-astrid.jpg', pos: 'center top', t: 'Astrid Fremau', s: 'Head of Medical, Flen Health' }, { img: 'spk-kristine.jpg', pos: 'center top', t: '<span class="tok">[speaker]</span>', s: '[role, hospital]' }] }),
        cta({ t: 'Save your place', p: ['Registration takes one minute. You can watch the recording afterwards too.'], b: [{ t: 'Register for free' }] })
      ]
    },
    {
      name: 'Reminder',
      subject: 'Tomorrow: burns in children, live',
      preview: 'Your link to join, and how to send a question in advance.',
      send: '1 day before, only to registrants',
      mods: () => [
        hero({ v: 'text', k: 'Tomorrow, <em>[time]</em>', t: 'See you tomorrow, <span class="tok">Sarah</span>', p: ['Here is your link. Join a few minutes early to test your sound.'], b: [{ t: 'Join the webinar', icon: 'play' }] }),
        text({ bg: 'grey', t: 'Have a question already?', p: ['Reply to this email and we will answer it during the session.'] }),
        products({ t: 'Used in the webinar', items: ['flamirins', 'flaminal'], bar: false })
      ]
    }
  ],

  pages: [
    {
      name: 'Registration',
      url: '/webinar-burns-in-children',
      form: 'First name, last name, work email, I am a, newsletter opt-in',
      /* Based on eventPage() in index.html (H2). Text changed, venues section removed because it is online. */
      html: mob => {
        const f = (l, ph, sel) => `<label>${l} <i>*</i><span class="fi${sel ? ' sel' : ''}">${ph}</span></label>`;
        const T = x => `<span class="tbd">${x}</span>`;
        return `<div class="web ev${mob ? ' m' : ''}">
  <div class="lp-n"><img src="assets/mail/flen-health-logo.png" alt="Flen Health"><span>Questions? <a href="#">Contact our team</a></span></div>
  <div class="lp-h">
    <div class="lp-t"><p class="k" style="color:var(--org)">Live webinar</p><h1 class="h1">Treating burns <b>in children</b></h1>
      <p class="p lead">Forty-five minutes on the first days of care, dressing choice and pain, with time for your questions.</p>
      <ul class="ev-facts"><li>${I.cal}<span><b>${T('[date]')}</b>${T('[time]')}, 45 minutes</span></li><li>${I.screen}<span><b>Online</b>join from anywhere</span></li><li>${I.flag}<span><b>Free</b>for healthcare professionals</span></li></ul>
      <div class="ev-ph" style="background-image:url(${IMG}ph-doctor.jpg)"></div></div>
    <div class="lp-f"><div class="in"><h2 class="h3">Register for free</h2><p class="sub">You get the link by email, and the recording afterwards.</p>
      <div class="two">${f('First name', 'Your first name')}${f('Last name', 'Your last name')}</div>
      ${f('Work email', 'name@hospital.org')}
      ${f('I am a', 'Choose', 1)}
      <div class="ok"><s></s><span>Send me the monthly newsletter with new evidence, webinars and events.</span></div>
      <a class="btn" href="#">Register</a>
      <p class="fine">You get a confirmation by email, and a reminder the day before. <a href="#" style="color:var(--blue)">Privacy policy</a></p></div></div>
  </div>
  <div class="wsec" style="background:var(--grey)"><div class="ev-ag"><div><p class="k" style="color:var(--org)">Programme</p><h2 class="h2">Forty-five minutes, from first aid to follow-up.</h2><p class="p">Three short talks, then your questions.</p></div>
    <ol>${[['0:00', 'Assessing the burn', 'Depth, size and when to refer.'], ['0:15', 'The first days', 'Cleaning and choosing a dressing that stays in place.'], ['0:30', 'Calm dressing changes', 'Less pain, shorter changes, involving the parents.'], ['0:40', 'Your questions', '']].map(a => `<li><span>${a[0]}</span><div><b>${a[1]}</b>${a[2] ? `<small>${a[2]}</small>` : ''}</div></li>`).join('')}</ol></div></div>
  <div class="wsec"><p class="k" style="color:var(--org)">Speakers</p><h2 class="h2">Learn from people who treat burns every day.</h2>
    <div class="ev-spk">${[['spk-astrid.jpg', 'Astrid Fremau', 'Head of Medical, Flen Health'], ['spk-kristine.jpg', T('[speaker]'), T('[role, organisation]')]].map(p => `<div><div class="ph" style="background-image:url(${IMG + p[0]})"></div><h3 class="h3">${p[1]}</h3><small>${p[2]}</small></div>`).join('')}</div></div>
  <div class="wband on-dark"><div><p class="k" style="color:#8FD3F4">Free and online</p><h2 class="h2">Save your place for the webinar.</h2></div><a class="btn" href="#">Register</a></div>
  <div class="lp-foot"><img src="assets/mail/flen-health-logo-wit.png" alt="Flen Health"><span><a href="#" class="li-l" style="color:inherit">${I.li}LinkedIn</a><a href="#" style="color:inherit">Privacy policy</a><a href="#" style="color:inherit">Cookie settings</a></span></div>
</div>`;
      }
    }
  ]
};
