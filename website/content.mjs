export const play = 'https://play.google.com/store/apps/details?id=com.bertoxic.stockmix';

export const guides = [
  {
    slug: 'inventory-tracking', label: 'Inventory', icon: 'box', photo: 'inventory-card', tour: 'scan',
    caption: 'Scan a product barcode', alt: 'A phone scanning a product barcode in Stockmix.',
    title: 'Know what’s on the shelf.',
    seo: 'Offline Inventory Tracking & Barcode Scanning',
    description: 'Use Stockmix to scan barcodes, track loose units and packs, set low-stock thresholds, and check your shelf count against your inventory records.',
    intro: 'Scan a barcode to find a product, check the price, and see how many units you have left.',
    sections: [
      ['Start with your opening stock', 'Choose your store currency before entering your first stock movement. Add each product with a name, selling price, and the unit you count on the shelf. A photo helps you tell similar items apart at a glance.'],
      ['Count loose units and whole packs', 'If you sell a box of 10 pens, set the pen as the base unit and the box size to 10. Four boxes and three loose pens give you 43 pens on hand. Selling one whole box brings the balance to 33.'],
      ['Find an item by barcode', 'Point your phone camera at a product barcode to open its record. If the code is new, use it to start an item. You can also search by name when a label is missing or damaged.'],
      ['Decide what to reorder', 'Set a low-stock threshold for the items you want to watch. Use the low-stock view when planning a restock. For a physical count, compare the shelf quantity with the recorded balance and review the difference before posting it.']
    ]
  },
  {
    slug: 'offline-point-of-sale', label: 'Point of sale', icon: 'receipt', photo: 'checkout-card', tour: 'checkout',
    caption: 'Record a sale at checkout', alt: 'A merchant holding a phone with the Stockmix checkout open.',
    title: 'From scan to receipt.',
    seo: 'Offline Point of Sale & Digital Receipts',
    description: 'Ring up cash sales offline on Android, calculate change, update stock and issue a receipt from the same transaction in Stockmix.',
    intro: 'Ring up a sale, work out the change, and hand over a receipt while your inventory updates.',
    sections: [
      ['Build the cart at the counter', 'Scan a barcode or find the product by name, then enter the quantity. Review the items and total before confirming the sale. If a customer steps away, hold their cart and come back to it.'],
      ['Count out the change', 'Enter the cash your customer hands over. For a $17.50 sale paid with a $20 bill, the checkout shows $2.50 change. Completing the sale records the transaction and deducts the sold units from stock.'],
      ['Give the customer a receipt', 'Open the receipt for a completed sale to review the items, quantities, and total. Share a digital copy or use the receipt printing options for a compatible printer.'],
      ['Look up a past sale', 'Open Records and find the sale by date. Its saved prices stay attached to the transaction, so you can look up what a customer paid even after changing a product’s current price.']
    ]
  },
  {
    slug: 'daily-sales-reports', label: 'Daily reports', icon: 'chart', photo: 'reports-card', tour: 'reports',
    caption: 'Review the day’s sales', alt: 'Stockmix showing a business summary on a phone at the counter.',
    title: 'See how the day went.',
    seo: 'Daily Sales Reports & Stock Records',
    description: 'Review daily sales, expenses and customer balances in Stockmix. Find individual transactions, export a CSV and back up your store records.',
    intro: 'Review sales, expenses, and customer balances when it’s time to close the shop.',
    sections: [
      ['Check the day’s takings', 'Open the dashboard for a sales overview. Use a date range in Records to look back at a particular day, then open individual sales when you need the details behind a total.'],
      ['Keep expenses and customer tabs in view', 'Record shop expenses as they happen. When a customer pays down a tab, record the repayment against that customer so you can see the remaining balance the next time they visit.'],
      ['Take records into a spreadsheet', 'Use the export options to save a CSV of stock or day records. Open it in a spreadsheet when you want to sort items, compare figures, or share a day’s activity with your bookkeeper.'],
      ['Save a restorable copy', 'Use Full backup & restore to create a JSON backup of your store. Keep a copy somewhere you can reach if you change phones. CSV exports are useful for analysis, while the full backup is the file to use for a restore.']
    ]
  },
  {
    slug: 'low-stock-and-reordering', label: 'Reordering', icon: 'box', tour: 'reorder',
    alt: 'The Stockmix shopping and reorder list on a phone.',
    title: 'Plan a restock before shelves run empty.',
    seo: 'Low-Stock Alerts & Reorder Lists for Small Shops',
    description: 'Set a low-stock threshold, check suggested reorder quantities, share a shopping list, and record what arrives with Stockmix.',
    intro: 'Turn the products running low into a shopping list you can review and share.',
    sections: [
      ['Set a threshold you can act on', 'Think about how many units you sell before your supplier can deliver again. If your shop sells about five bags of rice per day and a delivery takes two days, use ten bags as a starting point. Raise the threshold if delivery times or demand are unpredictable. Enter the threshold in the same unit you use to count the product.'],
      ['Review the suggested order', 'Open Shopping & reorder list to see items whose stock is at or below their alert threshold. For an item with a threshold of ten and six units on hand, Stockmix suggests fourteen more to reach twice the threshold. Review the quantity against shelf space, supplier pack sizes, and expected sales before you order.'],
      ['Share the list before you shop', 'Use Share reorder list to send the current list through your phone’s share menu. The list gives whoever is buying stock a starting point for their supplier order.'],
      ['Update stock when the delivery arrives', 'Count what you received and record that quantity as a restock. If you ordered twenty but received sixteen, add sixteen. Review the item’s movement history when you need to check what was added or sold.']
    ]
  },
  {
    slug: 'customer-credit-and-repayments', label: 'Customer credit', icon: 'receipt', tour: 'credit',
    alt: 'Stockmix displaying a customer balance and repayment options.',
    title: 'Keep customer tabs up to date.',
    seo: 'Customer Credit, Tabs & Partial Repayments',
    description: 'Track customer credit sales and record partial repayments on Android. See outstanding balances and payment history in Stockmix.',
    intro: 'See what each customer owes and update the balance when they pay.',
    sections: [
      ['Record a sale on a customer tab', 'Create or select a customer in Stockmix and link them to the credit sale during checkout. The customer’s record keeps their balance and credit activity together, so you can find it when they return.'],
      ['Record what the customer actually paid', 'Open the customer’s tab and choose Record repayment. If their balance is $58 and they pay $20, record $20 and the balance becomes $38. Add a payment reference or a note if you need to match it to another record later.'],
      ['Close the balance when they pay in full', 'Review the amount due before using the full-payment option. Stockmix records a repayment for the outstanding balance. Use the customer’s transaction history to review the original credit sale and any repayments.'],
      ['Review cash and credit at closing time', 'Use the sales records to check what was sold and the customer ledger to check what is still due. Keep a current full backup if you plan to move customer records to another phone.']
    ]
  }
];

export const workflows = [
  {
    guide: 'low-stock-and-reordering', kicker: 'Before you open', title: 'See what needs restocking.',
    body: 'Set a low-stock threshold for each product. Before you order, check what’s on hand, review suggested quantities, and share your shopping list from your phone.',
    example: 'Six bags left with a threshold of ten? The reorder list suggests fourteen more. Check your supplier’s pack size before placing the order.',
    link: 'Explore low-stock alerts and reorder lists'
  },
  {
    guide: 'offline-point-of-sale', kicker: 'At the counter', title: 'Record the sale and update stock.',
    body: 'Scan a barcode or search by name, confirm quantities, and enter the cash received to see the change due. When you finish the sale, Stockmix deducts the units and saves a receipt you can share.',
    example: 'If a customer gives you $20 for a $17.50 purchase, checkout shows $2.50 in change.',
    link: 'See how offline checkout works'
  },
  {
    guide: 'customer-credit-and-repayments', kicker: 'When customers pay later', title: 'Know what’s still owed.',
    body: 'Keep a record of credit sales by customer. When someone pays part of their tab, log the payment and see the remaining balance the next time they visit.',
    example: 'A $20 payment on a $58 tab leaves $38 due. You can add a reference to find the payment later.',
    link: 'Manage customer tabs and repayments'
  }
];

export const shopTypes = [
  ['Groceries and mini-marts', 'Scan packaged goods, sell by the piece or pack, and check which products are due for a restock.'],
  ['Market stalls and pop-ups', 'Record sales and issue receipts from your phone when the venue’s internet is unreliable.'],
  ['Boutiques and specialty shops', 'Use categories and product photos to find similar items, then export sales records for your books.']
];

export const faqs = [
  ['Can I use Stockmix without internet?', 'Yes. Once the app is installed, you can scan products, record sales, check stock, and review receipts offline. Your store records are saved on your device.'],
  ['Do I need a separate barcode scanner?', 'Your Android phone’s camera can scan product barcodes and QR codes. You can also search your inventory by name or enter a code manually.'],
  ['Can I sell both individual items and packs?', 'Yes. Set a base unit and the number of units in a pack. Whether you sell one piece or a whole pack, Stockmix updates the same inventory balance.'],
  ['Can I share or print a receipt?', 'You can share a digital receipt from a completed sale. Stockmix also offers receipt PDFs and printing on compatible classic Bluetooth ESC/POS printers on Android.'],
  ['Can I export my inventory and sales to a spreadsheet?', 'Yes. Export your inventory or day records as CSV and open them in Excel, Google Sheets, or another spreadsheet app.'],
  ['How do I move my records to a new phone?', 'Open Full backup & restore, save a full JSON backup, and transfer the file to your new phone. Restore it in Stockmix to bring your stock book and sales history across.']
];
