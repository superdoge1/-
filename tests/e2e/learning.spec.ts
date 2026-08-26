import{expect,test,type Locator}from'@playwright/test';

async function expectReadableBodyCopy(locator:Locator,expectedCount:number){
  await expect(locator).toHaveCount(expectedCount);
  expect(expectedCount).toBeGreaterThan(0);
  for(const element of await locator.all()){
    const metrics=await element.evaluate(node=>{
      const style=getComputedStyle(node);
      return{fontSize:parseFloat(style.fontSize),lineHeight:parseFloat(style.lineHeight)};
    });
    expect(metrics.fontSize).toBeGreaterThanOrEqual(16);
    expect(metrics.lineHeight/metrics.fontSize).toBeGreaterThanOrEqual(1.5);
  }
}
test('learner completes the first port and keeps the research note',async({page})=>{await page.goto('./');await expect(page.getByRole('heading',{name:'把世界 拆成一张订单。'})).toBeVisible();await page.getByRole('link',{name:'从第一站出发'}).click();await expect(page.getByRole('heading',{name:'选择能跑通的跨境模式'})).toBeVisible();await expect(page.locator('[data-lesson-controls]')).toHaveAttribute('data-ready','true');await page.getByLabel('目标客户的购买路径').check();await page.getByLabel('团队的履约和运营能力').check();await page.getByRole('button',{name:'核对判断'}).click();await expect(page.getByText('判断成立。继续保留来源与日期。')).toBeVisible();await page.getByLabel('调研笔记 仅保存在这台设备').fill('首发渠道必须匹配客户路径和履约能力。');await page.getByRole('button',{name:'记入完成台账'}).click();await page.reload();await expect(page.getByRole('button',{name:'已入账 · 点击撤销'})).toBeVisible();await expect(page.getByLabel('调研笔记 仅保存在这台设备')).toHaveValue('首发渠道必须匹配客户路径和履约能力。');await page.evaluate(()=>{Storage.prototype.setItem=()=>{throw new DOMException('full','QuotaExceededError')}});await page.getByRole('button',{name:'已入账 · 点击撤销'}).click();await expect(page.getByText('浏览器未能保存；本页关闭后会丢失')).toBeVisible()});
test('base path reaches the capstone',async({page})=>{await page.goto('./roadmap/');await expect(page).toHaveURL(/\/-\/roadmap\/$/);await page.getByRole('link',{name:/交付目标市场店铺方案/}).first().click();await expect(page).toHaveURL(/\/-\/learn\/launch-capstone\/$/);await expect(page.getByRole('heading',{name:'交付目标市场店铺方案'})).toBeVisible()});
test('unknown route shows route guidance',async({page})=>{await page.goto('./missing-route/');await expect(page.getByText('ROUTE NOT FOUND · 404')).toBeVisible();await expect(page.getByRole('link',{name:'返回航线图'})).toBeVisible()});

test('trade field desk stays operable on a narrow reduced-motion viewport',async({page})=>{
  await page.setViewportSize({width:375,height:812});
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('./');

  await expect(page.locator('body')).toHaveAttribute('data-interface','trade-field-desk');
  await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBe(true);

  const touchTargets=page.locator('.hero-actions a, .site-header nav a');
  await expect(touchTargets).toHaveCount(6);
  for(const target of await touchTargets.all()){
    expect((await target.boundingBox())?.height??0).toBeGreaterThanOrEqual(44);
  }

  const entrance=page.locator('[data-entrance]').first();
  await expect(entrance).toBeVisible();
  expect(await entrance.evaluate(element=>getComputedStyle(element).animationName)).toBe('none');

  const percentage=page.locator('[data-progress-percentage]');
  await expect(percentage).toHaveText('0%');
  await page.getByRole('link',{name:'从第一站出发'}).click();
  await expect(page.locator('[data-lesson-controls]')).toHaveAttribute('data-ready','true');
  await page.getByRole('button',{name:'记入完成台账'}).click();
  await page.goto('./');
  await expect(percentage).toHaveText('9%');
});

test('trade field desk computed styles preserve its accessibility contract',async({page})=>{
  await page.setViewportSize({width:1440,height:1000});
  await page.goto('./');

  const tokens=await page.locator(':root').evaluate(element=>{
    const style=getComputedStyle(element);
    return Object.fromEntries(['paper','sheet','ink','muted','orange','sea','brass','line','wash'].map(token=>[token,style.getPropertyValue(`--${token}`).trim().toUpperCase()]));
  });
  expect(tokens).toEqual({paper:'#F5F0E6',sheet:'#FFFDF7',ink:'#0C2E3B',muted:'#52666C',orange:'#B9471D',sea:'#126768',brass:'#9B7427',line:'#AEBBB7',wash:'#DFE9E7'});

  const paragraphs=page.locator('main p:visible');
  expect(await paragraphs.count()).toBeGreaterThan(0);
  for(const paragraph of await paragraphs.all()){
    const metrics=await paragraph.evaluate(element=>{
      const style=getComputedStyle(element);
      return{fontSize:parseFloat(style.fontSize),lineHeight:parseFloat(style.lineHeight)};
    });
    expect(metrics.fontSize).toBeGreaterThanOrEqual(16);
    expect(metrics.lineHeight/metrics.fontSize).toBeGreaterThanOrEqual(1.5);
  }

  const navLinks=await page.locator('.site-header nav a').all();
  for(let index=1;index<navLinks.length;index+=1){
    const previous=await navLinks[index-1].boundingBox();
    const current=await navLinks[index].boundingBox();
    expect((current?.x??0)-((previous?.x??0)+(previous?.width??0))).toBeGreaterThanOrEqual(8);
  }

  const courseLinks=page.locator('.lesson-card h3 a');
  await expect(courseLinks).toHaveCount(11);
  for(const link of await courseLinks.all()){
    expect((await link.boundingBox())?.height??0).toBeGreaterThanOrEqual(44);
  }
});

test('supporting body copy meets the readable typography floor',async({page})=>{
  await page.setViewportSize({width:375,height:812});
  await page.goto('./resources/');
  await expectReadableBodyCopy(page.locator('body > footer p'),2);
  await expectReadableBodyCopy(page.locator('main blockquote'),1);

  await page.goto('./learn/business-models/');
  await expectReadableBodyCopy(page.locator('.quiz-options label span'),3);
  await expectReadableBodyCopy(page.locator('.note-label'),1);
  await expectReadableBodyCopy(page.locator('.note-label span'),1);
  await expectReadableBodyCopy(page.locator('.save-status'),1);
});

test('course ports expose an ordered and accessible sequence',async({page})=>{
  await page.goto('./');
  const routeList=page.getByRole('list',{name:'十一站航线'});
  await expect(routeList).toHaveCount(1);
  const ports=routeList.getByRole('listitem');
  await expect(ports).toHaveCount(11);
  const firstHeading=ports.first().locator('h3');
  const lastHeading=ports.last().locator('h3');
  await expect(firstHeading).toHaveCount(1);
  await expect(lastHeading).toHaveCount(1);
  expect(await firstHeading.ariaSnapshot()).toContain('港口 01：');
  expect(await lastHeading.ariaSnapshot()).toContain('港口 11：');

  await page.goto('./roadmap/');
  const roadmapLists=page.locator('.route-list');
  await expect(roadmapLists).toHaveCount(4);
  expect(await roadmapLists.evaluateAll(lists=>lists.every(list=>list.tagName==='OL'&&[...list.children].every(item=>item.tagName==='LI')))).toBe(true);
});

test('each primary route exposes one page-level heading',async({page})=>{
  const routes=[
    {path:'./roadmap/',heading:'三段航线'},
    {path:'./projects/',heading:'三份实战单'},
    {path:'./resources/',heading:'来源登记'},
  ];
  for(const route of routes){
    await page.goto(route.path);
    const headings=page.getByRole('heading',{level:1});
    await expect(headings).toHaveCount(1);
    await expect(headings).toHaveText(route.heading);
  }
});
