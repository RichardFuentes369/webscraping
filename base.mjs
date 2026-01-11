import { chromium } from 'playwright'

const browser = await chromium.launch({ headless: true })
const page = await browser.newPage()

await page.goto('https://santander.gov.co/publicaciones/noticias/?tema=2', { waitUntil:"domcontentloaded" })

await page.waitForSelector('.style-scope .ytd-playlist-panel-renderer', { timeout: 10000 });

const exists =  await page.$('.style-scope .ytd-playlist-panel-renderer')

if(!exists){
    console.log('No se encontro el selector')
}else{
    console.log('Se encontraron rows')
    await browser.close()
}