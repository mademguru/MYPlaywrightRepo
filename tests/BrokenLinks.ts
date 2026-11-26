import {chromium, Browser, Page, Locator} from "@playwright/test";


async function getAllLinksfromPage1(page:Page):Promise<string[]>{
    const alllinks = await page.getByRole('link').all();

    const allhrefs= await Promise.all(
                alllinks.map(async link=>{
                     return await link.getAttribute('href');
                })
            );

    return allhrefs.reduce((links, link)=>{
                  if(link){
                    links.push(link)
                  }
                  return links;
              }, [] as string[]);
}





