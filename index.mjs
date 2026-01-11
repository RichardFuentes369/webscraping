import { chromium } from 'playwright'

const browser = await chromium.launch({ headless: true })
const page = await browser.newPage()

await page.goto('https://www.youtube.com/watch?v=SOOXV0r5SnQ&list=RDSOOXV0r5SnQ&start_radio=1', { waitUntil:"domcontentloaded" })

await page.waitForSelector('ytd-playlist-panel-video-renderer', { timeout: 10000 });

const exists =  await page.$('ytd-playlist-panel-video-renderer')

if(!exists){
    console.log('No se encontro el selector')
}else{
    console.log('Se encontro el selector')

    const cards = await page.$$eval("ytd-playlist-panel-video-renderer", (results) => 
        results.map((element)=>{
            const img = element.querySelector("img").getAttribute("src")
            const title = element.querySelector("#video-title").getAttribute("title")
            return { img, title }
        })
    )

    console.log(cards)

    await browser.close()
}