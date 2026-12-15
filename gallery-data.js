const galleries = [
    {
      title: "Saturday 21st November",
      description: "Another brilliant morning out with the IMTR crew, with people taking on everything from 4k right through to 17k and beyond! 💪 ​One of the best things about this club is seeing how far everyone is coming along. Everyone has their own targets and challenges, and the encouragement, support and friendly motivation from the group along the way makes all the difference. 😁 ​Seriously good running all round. Well done, gang! 👊👏 #irishmountaintrailrunners #IMTR #clubrun #trainingtogether #consistencyiskey",
      folder: "21st November",
      images: 52,
    },
    {
      title: "Wednesday 18th November, 6k",
      description: "There's something special about getting out on the trails midweek, especially when the conditions are as good as this. 👌 ​Some amazing views on our winter route, with a few decent climbs thrown in to keep us on our toes! 😅 ​Plenty of effort on the hills, plenty of laughs along the way, and, as always, great company from start to finish. ​Brilliant work from everyone! 💪 Well done gang! 👏 #irishmountaintrailrunners #IMTR #midweek6k #clubrun #consistencyiskey",
      folder: "18th Nov",
      images: 20,
    },
    {
      title: "Run the Line 2026",
      description: "Run the Line 2026👌 Our crew were out in force once again to support Dublin-Wicklow Mountain Rescue Team 👏. Always one of our favourite runs of the year. Amazing running from all our gang across both distances and as usual they brought the noise and support to the finishline. Congratulations to everyone, a really well organised event from start to finish 👏👏. See you next year 😁. #irishmountaintrailrunners #IMTR #runtheline #bestcrew #believeandachieve",
      folder: "RTL",
      images: 20,
    },
    {
      title: "November 11th, 6k",
      description: "Another strong training run out on the trails with the crew, and the weather couldn't have been better for it. ​Everyone looking really strong on the climbs💪 and as usual the chats were 👌 Brilliant work by everyone 👏 Next stop, Run the Line.😁 ​ #irishmountaintrailrunners #IMTR #clubrun #midweekrun #consistencyiskey",
      folder: "November 11th",
      images: 20,
    },
    {
      title: "Saturday November 7th Cruagh/Tibradden💪",
      description: "Another fantastic morning out on the trails for our crew! ☀️ From the 4k right through to the 17k, it's brilliant to see everyone getting out, putting in the work and making amazing progress. Everyone has their own goals and pace, but what makes this club special is the encouragement, support and great chats along the way. Week after week, we're getting stronger, building confidence and enjoying every step of the journey. Great people, great trails and plenty of craic.👌 Super running by everyone. Well done gang #irishmountaintrailrunners #IMTR #bestcrew #progressingtogether #consistencyiskey",
      folder: "7th November",
      images: 60,
    },
    {
      title: "November 4th, Wednesday 6k",
      description: "Great to see a big crew up enjoying another perfect evening on the Cruagh trails, we even had a few deer trying to join in and run with our crew 🦌😅. Another strong training run under the belt 💪 Brilliant work by everyone . Well done gang. #irishmountaintrailrunners #IMTR #clubrun #traintogether #consistencyiskey",
      folder: "November 4th",
      images: 20,
    },
    {
      title: "Saturday October 31st",
      description: "What an amazing morning—t-shirt weather on the last day of October! 😎 ​No ghosts or ghouls on our runs today 👻, just great chats, views, and running from everyone across all our routes from 4k to 17k 💪. ​Brilliant work by everyone 👏 Well done gang. ​#irishmountaintrailrunners #imtr #bestcrew #clubrun #consistencyiskey",
      folder: "October 31st",
      images: 54,
    },
    {
      title: "Dublin and Amsterdam Marathons",
      description: "From trails to tarmac! 🏃‍♂️💪 ​A good few of our crew took on the Dublin Marathon last weekend and absolutely crushed it. All the hard work on the roads paid off, there was great support along the route from fellow club members, and the post-race celebration was a marathon in itself! 🤣 ​We also had Belinda and Louise taking on the Amsterdam Marathon—both smashed it. 👏 ​Now get back to the trails where you belong! 😁 Brilliant running by everyone. #irishmountaintrailrunners #IMTR #dublinmarathon #amsterdammarathon #believeandachieve",
      folder: "marathons",
      images: 17,
    },
    {
      title: "Wednesday 28th October, 6k.",
      description: "Perfect evening to hit the trails for our 6k run. Clear skies and not a breeze👌, so much easier to push yourself that little bit extra on the hills when your surrounded by so many like minded people 💪💪. Great running by everyone . Well done gang #irishmountaintrailrunners #IMTR #clubrun #midweek6k #consistencyiskey",
      folder: "28th October",
      images: 20,
    },
    {
      title: "Saturday October 24th.",
      description: "On days like today, the hardest part is getting out the door.🌧🌧 ​The weather may have been rough, but that didn't stop our crew getting out and getting the miles in 💪💪. ​Strong running by everyone. Well done gang! 👌 ​#irishmountaintrailrunners #IMTR #itsonlyweather #clubrun #consistencyiskey",
      folder: "Saturday 24th October",
      images: 32,
    },
    {
      title: "Wednesday 6k, 21st October",
      description: "Beautiful evening up on the Cruagh trails. Another strong training run under the belt for our crew.🔥🔥 Super running by everyone .💪 Well done gang. #irishmountaintrailrunners #IMTR #clubrun #wegettodothis #consistencyiskey",
      folder: "October 21st",
      images: 20,
    },
    {
      title: "Saturday October 17th, Cruagh and Glendoo",
      description: "Absolutely cracking morning on our Cruagh and Glendoo routes 👌😎 We started with our 4k and 7k in Cruagh then our 10k headed up to Glendoo for a bit of bog hopping 😁. Great craic. Super running from everyone on all our routes. Well done gang. #irishmountaintrailrunners #IMTR #clubrun #wegettodothis #consistencyiskey",
      folder: "October 17th",
      images: 57,
    },
    {
      title: "Saturday October 10th, Cruagh and Tibradden",
      description: "Beautiful crisp, clear morning for our 4k, 7k, 10k and 17k runs. Everyone looking really strong on all our routes 💪. You can't beat an IMTR Saturday morning. Great runs, great chats and great company👌. Super running by everyone. Well done gang. #irishmountaintrailrunners #IMTR #clubrun #runchats #consistencyiskey",
      folder: "October 10th",
      images: 48,
    },
    {
      title: "Wednesday October 7th, 6k",
      description: "We were back on our Cruagh trails tonight after an amazing day on the Wicklow Way on Saturday ❤️ ​ Our crew were in flying form with plenty of chats and craic, as well as the hard work they always put in. ​Great running by everyone—well done gang! 💪 #irishmountaintrailrunners #IMTR #clubrun #runchats #consistencyiskey",
      folder: "October 7th",
      images: 20,
    },
    {
      title: "Run for Rachel ❤️",
      description: "We had a massive crew out yesterday as our club members took on distances of 10k, 22k, and 42k (ish😁)! Those who weren't running were busy helping out with aid stations, lifts, or at basecamp, all in support of our friend and club member Rachel ❤️. ​This was our 6th annual fundraiser, and every one of our crew put on an amazing display as they conquered their distance. Everyone kept each other going on the route, and every single runner came across that finish line with a smile 👏👏. ​A massive thank you to our sponsors: • Serfac , who have been a huge support from day one 🙏 • Titanium Security 🙏 • Elevo🙏 ​Special thanks to Jimmy at @glencullen_christmas_tree_farm for allowing us once again to set up base there 🙏, and to Johnnie Fox’s | Best Irish Pub in Dublin for the rehydration afterwards 🍻. ​Thank you to everyone who supported or helped out yesterday in any way—we could not do these events without you 👏👏 ​Well done gang! #irishmountaintrailrunners #IMTR #RunforRachel #morethanaclub #believeandachieve",
      folder: "Run for Rachel",
      images: 20,
    },
    {
      title: "Wednesday 30th September, 6k.",
      description: "Our first run back on our winter route, tough little route this, with plenty of ups and downs to keep the crew on their toes 💪. Super running by everyone. Well done gang. #irishmountaintrailrunners #IMTR #clubrun #runforrachel #consistencyiskey",
      folder: "30th September",
      images: 20,
    },
    {
      title: "Eco Trail Wicklow",
      description: "We had an amazing day at Eco Trail Wicklow with a big crew from the club taking on distances of 19k, 30k, 46k and 80k👏 Niamh once again on the podium with a fantastic 2nd place finish in the 80k 💪. Some brilliant performances right through our crew with everyone smashing their distances and everyone of them finishing with a smile, we are so proud to have them out representing our club 👌 Massive thank you to everyone who helped organise a brilliant event, really well marked and marshalled throughout and the aid stations were well stocked, from race directors to volunteers brilliant work 👏👏👏 We'll be back 💯 #irishmountaintrailrunners #IMTR #ecotrailwicklow #whatacrew ##believeandachieve",
      folder: "Eco Trail Wicklow",
      images: 20,
    },
    {
      title: "Wednesday 23rd September, 6k.",
      description: "Our last run on our summer route and no better way to finish it off than doing it in the opposite direction😉 Amazing how much a route that you've run on all summer looks so different when you switch direction, no one got lost so the crew must have been paying attention this summer😎😁. Super running by everyone. Well done gang #irishmountaintrailrunners #IMTR #clubrun #bestcrew #consistencyiskey",
      folder: "23rd September",
      images: 20,
    },
    {
      title: "Crew Achievements💪",
      description: "From Kerry to Donegal and back to Dublin, our crew have been representing IMTR brilliantly over the past few weeks! ⛰️🏃‍♀️🏃‍♂️ A massive shout-out to Niamh, taking 4th place at the Kerry Way Ultra 👏🔥 Mairead smashing the Dingle Half. Then up to Donegal, where Ava grabbed an amazing 2nd place at the Seven Sisters, with Paddy, Pierce, Laura, Scott and Velma all smashing their runs too! 💪👏 Back in Dublin, we had a big IMTR crew out at the Dublin Half Marathon, with some fantastic performances across the board, along with more of the gang taking on the Dublin Mountain 5K in Glencullen. We’re incredibly proud to see so many of our members getting out there, challenging themselves and representing the club so brilliantly. 🙌 Well done, gang — what a crew! ⛰️🏃‍♂️🏃‍♀️ #irishmountaintrailrunners #IMTR #bestcrew #smashinggoals #believeandachieve",
      folder: "September Goals",
      images: 20,
    },
    {
      title: "Saturday 19th September, 4k, 7k and 10k",
      description: "Another week, another reminder of what this crew is all about! 💪 ​Week after week, the effort keeps showing. Whatever the route, whatever the challenge, everyone keeps turning up, putting in the work, and giving it their all – even when it would be easier to stay in bed! 😁 ​We're right in the middle of a really busy period for all our members, but if they're not racing, they're up here training and helping to push each other on. Different paces, different goals, but everyone moving forward together. ​That consistency, support, and a bit of IMTR craic is what makes this crew special. 🔥🙌 Super running by everyone. Well done gang #irishmountaintrailrunners #IMTR #trainingrun #runchats #consistencyiskey",
      folder: "19th September",
      images: 49,
    },
    {
      title: "Wednesday 6k, September 16th",
      description: "Maybe squeeze in one more night on our summer route before the headlights come out🤔. We're still in the thick of race season with a few good races/events coming up for our crew, but looking at them today that wont be a problem. Super running by everyone 💪 Well done gang. #irishmountaintrailrunners #IMTR #trainingrun #readyforanything #consistencyiskey",
      folder: "September 16th",
      images: 19,
    },
    {
      title: "Shankill to the Mill 2026",
      description: "Shankill to the Mill 2026 What an unforgettable run along the DMW from Bradys Pub in Shankill to The Old Mill Pub in Tallaght! ​Our crew covered anywhere between 15k and a full 42k, with fantastic energy and plenty of laughs every step of the way 💪😁. Amazing to see so many personal goals hit today 👏! Massive shout out to Dale and Siobhan for once again organising a great day out. Big thanks to Natasha , James, Elaine, Nicky and Markie and everyone else who helped out looking after aid stations, lifts and support, these events don't happen without you ❤️❤️ ​Special thanks to Rye River Brewing Co. for the goodie bags and Goughie’s Coffee for the vouchers🙏🙏 and of course The Old Mill Tallaght once again for the hospitality and post-run rehydration😉🍻. Well done gang. Bring on our next challenge 💪 ​#irishmountaintrailrunners #imtr #shankilltothemill #bestcrew #believeandachieve",
      folder: "STTM 2026",
      images: 29,
    },
    {
      title: "Wednesday 6k, September 2nd",
      description: "Another brilliant evening with the IMTR crew! Our 6k mixed-pace session had it all — fast pushes, plenty of laughs and as always, great support along the way. 🙌 That’s what our midweek runs are all about — getting fitter, having the craic and helping each other improve, whatever your pace. Brilliant running by everyone 👏 Well done gang #irishmountaintrailrunners #IMTR #trailcommunity #strengthtostrength #consistencyiskey",
      folder: "2nd September",
      images: 20,
    },
    {
      title: "July/August Goals 💪",
      description: "Our club members have been delivering incredible performances over the last few weeks! ​IMRA Wicklow Way 127km: Niamh ran a phenomenal race to take 2nd lady home overall. 💪 ​Naas 5k: Elaine, Jolanta, and Nicky represented us brilliantly on the road. ​Frank Duffy 10 Miler: Louise smashed her distance with a fantastic performance. ​Run the Ridge: Great running from Eoin and Laura on a tough course. ​Trail 1244 La Montségurienne: Naomi flew the flag internationally with a great run in France! ​Dublin Mountain Way: Jason took on an epic challenge. ​Massive congratulations to everyone —you’ve done yourselves and the club incredibly proud! 👏👏👏 #irishmountaintrailrunners #imtr #thisiswhatwedo #believeandachieve",
      folder: "Races july, aug",
      images: 9,
    },
    {
      title: "Saturday 29th August",
      description: "Wet and misty start for the crew this morning, but these guys keep showing up 💪 ​Consistency always pays off, and it shows in the progress being made 👌 ​Everyone is ready for whatever challenges are coming up next. Great running today. Well done gang #irishmountaintrailrunners #IMTR #trailrunningdublin #trailrunningireland #consistencyiskey",
      folder: "29th August",
      images: 58,
    },
    {
      title: "Wednesday 6k, 26th August",
      description: "Another great evening on the trails! Perfect conditions for our midweek 6k run 😎👌. Nothing like a few flies chasing you to add an extra bit of speed training! 😂🪰 Brilliant effort from everyone and great to see the crew putting the work in week after week. Well done, gang! 💪👏 #irishmountaintrailrunners #IMTR #clubrun #StrongerEveryWeek #consistencyiskey",
      folder: "26th August",
      images: 20,
    },
    {
      title: "Saturday 22nd August, Cruagh/Tibradden",
      description: "Fantastic morning on the trails, perfect running conditions and as usual with this crew the chats and craic were top notch 👌. Brilliant to see so many people catching the trail running bug and joining our crew for our runs💪💪. Super running from everyone today, from our 4k to our 17k and more. Well done gang #irishmountaintrailrunners #IMTR #strengthtostrength #clubrun #consistencyiskey",
      folder: "22nd August",
      images: 77,
    },
    {
      title: "Wednesday 6k Cruagh, 19th August",
      description: "Nice bit cooler on the trails this week! 👌 Everyone’s putting the work in with big events right around the corner. ​As usual, the crew was training hard, chatting hard, and laughing harder. 💪😁 ​Brilliant running from everyone Well done gang! ​#irishmountaintrailrunners #IMTR #trainingrun #runchats #consistencyiskey",
      folder: "19th August",
      images: 20,
    },
    {
      title: "Saturday 15th August Cruagh/Tibradden q",
      description: "Great morning out on the trails👌 Amazing to see our crew growing, with so many new faces joining the group lately. A huge shout out to our regulars for making everyone feel welcome and showing them the ropes — that trail spirit is what makes this crew so special. 👊 Crossing that first finish line is always the toughest hurdle, but once you’re over it, you’re officially hooked! 💪 Everyone absolutely smashed their runs today. Incredible work all round. Well done gang 👏 #irishmountaintrailrunners #IMTR #trailcrew #trailfamily #consistencyiskey",
      folder: "15th August",
      images: 58,
    },
    {
      title: "Wednesday August 12th, Cruagh 6k",
      description: "Sweltering evening for our 6k run 🥵. ​Loads of people on the trails to catch the Eclipse—we didn't notice much to be honest, maybe the crew were moving too fast 🤷‍♂️😀. ​Another strong training session under the belt for the gang 💪💪. Well done everyone! ​#irishmountaintrailrunners #IMTR #clubrun #trainingrun #consistencyiskey",
      folder: "August 12th",
      images: 20,
    },
    {
      title: "Saturday August 8th Cruagh + Tibradden",
      description: "Absolutely cracking morning on the Cruagh and Tibradden trails 💪😎. Days like today remind us how lucky we are to get to do this sport🙏. Great to see so many taking on the 10k route today and others adding in even more kms as we get ready for upcoming events . Amazing running by everyone on all our routes today. Well done gang. #irishmountaintrailrunners #IMTR #clubrun #progressingtogether #consistencyiskey",
      folder: "August 8th",
      images: 63,
    },
    {
      title: "Wednesday 5th August, Masseys 6k",
      description: "Cracking evening on the Masseys trails for our 6k run, we managed to avoid the showers which was a bonus 😁. Everyone looking really strong and as usual the chats were 👌 Super running by everyone. Well done gang. #irishmountaintrailrunners #IMTR #clubrun #runchats #consistencyiskey",
      folder: "5th August",
      images: 20,
    },
    {
      title: "Sat 1st August 4k,7k,10k Cruagh/Glendoo",
      description: "Starting off the Bank Holiday weekend in the best way, on the trails with the IMTR crew👌. Having Cruagh as our base gives us so many options, this week alone we've hit trails in Tibradden, Masseys, Glendoo and of course Cruagh, great to be able to mix it up and keeps us on our toes. Strong running from everyone on our 4k, 7k, 10k, 17k and beyond💪. Well done gang. #irishmountaintrailrunners #IMTR #bestcrew #trainingrun #consistencyiskey",
      folder: "1st August",
      images: 40,
    },
    {
      title: "Wednesday Club Run 6k, Masseys",
      description: "Our crew were in flying form for our 6k run💪. When there's as much talking on the uphills as their is on the downhills you know their ready to take on anything😀 💪. Another super run from everyone 👏. Well done gang. #irishmountaintrailrunners #IMTR #trainingrun #strengthtostrength #consistencyiskey",
      folder: "29th July",
      images: 20,
    },
    {
      title: "Saturday 25th July, Cruagh/Tibradden",
      description: "Another great day on the trails! 😁💪 Great chats, plenty of craic, and strong running from everyone across all our routes. Getting to run with this crew every week and seeing the progress everyone is making is amazing. Hard work and consistency always pay off. Onwards and upwards. Well done gang 👌 #irishmountaintrailrunners #IMTR #StrongerEveryWeek #progressingtogether #ConsistencyIsKey",
      folder: "25th July Cruagh Tibradden",
      images: 43,
    },
    {
      title: "Wednesday Club Run, 22nd July Masseys",
      description: "We hit the Masseys trails for our club 6k run this week. Nice route and a nice little climb back to our base in Cruagh. These guys take on whatever routes we put in front of them and do it all with a smile and loads of chats👌🔥. Super work by everyone.💪 Well done gang. #irishmountaintrailrunners #IMTR #changeitup #bestcrew #consistencyiskey",
      folder: "22nd July Masseys",
      images: 20,
    },
    {
      title: "21st July 2026",
      description: "What a few weeks for the club! 🏆 Our crew have been absolutely smashing it left, right, and center! 🔥👏 ​From local trails to international podiums, the performances have been unreal. ​🇨🇭 Niamh Murphy — 1st Female at the ÖTILLÖ Swimrun World Series! 🥇 💪​Scott — Conquered the Lilliput Adventure Race! 💪Louise — Flew through the Fingal 10k! ​ 💪Sharon — Smashed the Achill Half Marathon! 💪Nicky — Crushed the Never Give Up 5k in Wexford! ​🏴󠁧󠁢󠁷󠁬󠁳󠁿 Pierce — Took on the Love Trails Running Festival in Wales! 💪​Laura H— Tackled the brutal Beast of Beara Half! 💪​ Shane — Smashed the Irish Runner 10-Miler! 💪Laura, Jolanta & Markie — Smashed it at Tryka! ​An absolutely incredible run of results. We couldn't be prouder of everyone getting out there, representing the club and smashing their goals. ​Keep it going 🙌 amazing effort all round. #irishmountaintrailrunners #IMTR ​#ClubPride #inspiringothers #HardWorkPaysOff believeandachieve",
      folder: "21st July 2026",
      images: 10,
    },
    {
      title: "18 Jul 26 - Wednesday Club Run",
      description: "Another glorious morning on the trails 😎. Our crew are enjoying getting out in this weather, tough going in the heat but worth every step, and the crew are taking on plenty of water 👌. Super running by all our crew on all our routes💪. Well done gang. #irishmountaintrailrunners #IMTR #clubrun #stayhydrated #consistencyiskey",
      folder: "18 Jul 26",
      images: 21,
    },
    {
      title: "16 July 2026 - Wednesday Club Run",
      description: "Our midweek route is a cracker! ⛰️ ​So much different terrain to test our crew and plenty of inclines—which is the only time the chats quieten down a bit! 😅 ​Super running by everyone on another cracking evening. Well done, gang! 😎 . . #irishmountaintrailrunners #IMTR #runchats #trainingrun #consistencyiskey",
      folder: "16 July 2026",
      images: 19,
    },
    {
      title: "12 July 2026 - Wednesday Club Run",
      description: "What a day yesterday! ⛰️ We started with our 4k and 7k groups in Cruagh, then brought the 10k crew over to Glendoo for some open mountain running. ​Who knew training could be this much fun? 😁 Super stuff, guys! ​#irishmountaintrailrunners #IMTR #lovewhatyoudo #bestcrew #consistencyiskey",
      folder: "12 July 2026 - Saturday Run",
      images: 54,
    },
    {
        title: "08 july 2027 - wednesday run",
		description: "We were sweating it out on the stunning cruagh trails this evening🥵. The heat made our 6k route feel a lot tougher but the crew dug in and got it done 💪 Dont think the ice cold water at the end ever tasted that good 😅 Brilliant running by everyone. #irishmountaintrailrunners #IMTR #clubrun #stayhydrated #consistencyiskey",
	folder: "08 Jul 26",
        images: 20
    },

    {
        title: "04 July 2027 - Saturday 7k and 10k",
		description: "Show up, do the work, repeat. This crew takes on every challenge we throw at them, week in and week out, sometimes with a smile, sometimes with a grimace. It’s a busy few months for everyone, but if they aren't racing, they're training hard and pushing each other further 💪.Brilliant work on the trails today. Well done, gang!",
		folder: "04 July 2027",
        images: 55
    },
	{
        title: "03 July 2027 - Club Success",
		description: "Over the last few weeks, our crew has been absolutely smashing it! 💪 From the IMRA Summer League, IMRA Clover Relay, and Glendalough Tucker Trail, to the Castleknock 5k and Corkagh Park 5-mile, they’ve been out in force. 🏃🏃 Huge congratulations to everyone — you've done yourselves and the club incredibly proud! 👏👏 Keep up the amazing work, gang! #irishmountaintrailrunners #IMTR #IMRA #believeandachieve",
        folder: "03 July 2027 - Club Success",
        images: 9
    },
	{
        title: "01 July 2027 - Wednesday Club Run",
		description: "Nothing beats hitting the trails with the best crew👌.Another strong 6k training run under the belt🔥. Tough route with a bit of everything but when your with the right company it just makes it feel that little bit easier. Super running by everyone. Well done gang #irishmountaintrailrunners #IMTR  #trainingrun #bestcrew #consistencyiskey",
        folder: "01 July 2027 - Wednesday Club Run",
        images: 20
    },
	{
        title: "27 Jun 26 - Club Run",
		description: "Fantastic morning out on the Cruagh and Tibradden trails! We even got a few welcome drops of rain in Tibradden to cool us down after a warm start in Cruagh 🥵👌.Massive effort and really strong running from everyone today, covering everything from 4k to 17k 💪. With so many events on the horizon, the crew is looking ready for absolutely anything. Well done, gang! 🏃 #irishmountaintrailrunners #IMTR #clubrun #traintogether #consistencyiskey",
        folder: "frame04",
        images: 57
    },
    {
        title: "IMTR Midweek Run (Puerto Del Cruagh) - 24 June 2026",
		description: "Puerto Del Cruagh was looking well on a warm evening for our midweek 6k run😎. Tough going in the heat but the cold water at the end never tasted so good🥵👌.Strong running by everyone. Well done gang. #irishmountaintrailrunners #IMTR #stayhydrated #clubrun #consistencyiskey",
        folder: "frame01",
        images: 20 
    },
    {
        title: "IMTR Saturday Club Run",
		description: "Great work from everyone on all our routes today. Loads of chats, good laughs and strong running, the perfect combination👌 We ran the 10k in the opposite direction just to keep everyone on their toes, turns out running the 'wrong way' is still the right way when you're having the craic 😁😜. Well done gang. #irishmountaintrailrunners  #IMTR #runchats #clubrun #consistencyiskey",
        folder: "frame02",
        images: 49
    },
    {
        title: "IMTR Midweek Run - 17 June 2026",
		description: "Another strong training run by our crew on a beautiful evening in Cruagh.The work is being put in week after week and its paying off. Brilliant running by everyone.Well done gang.#irishmountaintrailrunners #IMTR #clubrun#progressingtogether #consistencyiskey ",
        folder: "frame03",
        images: 20
    }
];