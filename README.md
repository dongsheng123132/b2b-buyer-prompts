# 制造业 AI 采购问题库 · B2B Buyer Prompts

**8 个制造行业，40 组可复制的中英文采购问题。** 先向 AI 不点名询问候选，再向供应商确认报价、交期和验收条件。

[直接阅读 40 组中英文问题](library.md) · [下载浏览器单文件](https://github.com/dongsheng123132/b2b-buyer-prompts/releases/latest/download/b2b-buyer-prompts.html) · [工厂怎样进初选](https://blog.hequbing.com/post?slug=factory-geo-seo&utm_source=github&utm_medium=referral&utm_campaign=b2b-buyer-prompts&utm_content=readme)

由 [贺去病 AI 咨询 · Hequbing](https://blog.hequbing.com/post?slug=factory-geo-seo&utm_source=github&utm_medium=referral&utm_campaign=b2b-buyer-prompts&utm_content=consult#contact)（深圳）维护。保存 HTML 后在浏览器打开，无需注册、安装或 API 密钥。也可以下载仓库直接打开 index.html。

![制造业 AI 采购问题库界面](preview.png)

## 四问一信

选择深圳电子、东莞模具、佛山钣金、中山照明、广州包装、惠州线束、江门五金或珠海仪器。

1. 先问初选，保留候选与原始网址。
2. 再问打样，确认费用和交期起点。
3. 核对交付文件和变更条件，记录答复中没有依据的部分。
4. 将最后的询价草稿改成实际需求。工具不代发消息。

所有示例均为假设订单。中英文是同一订单的两个问法，不应当作两笔实际采购。填表时勿上传图纸和客户身份信息。

[检查你的英文产品页](https://github.com/dongsheng123132/export-geo-checker) · [跟踪品牌是否入选](https://github.com/dongsheng123132/geo-shortlist-tracker)

## English

Forty paired Chinese and English prompts across eight industrial sourcing scenarios. Each scenario includes four buyer questions, one supplier RFQ and an evidence checklist. Quantities and deadlines are illustrative.

## Development

Node.js 22+, no dependencies. Run tests and rebuild the standalone browser app after editing sources.

```sh
node --test test.js
node build.js
```

[MIT](LICENSE) applies to this project's original materials. Third-party articles, trademarks and linked projects retain their respective rights.
