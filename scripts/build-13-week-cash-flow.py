"""Build the free 13-week cash flow template (public/downloads/zenith-13-week-cash-flow-template.xlsx).

    python3 scripts/build-13-week-cash-flow.py

Blue cells are inputs; black cells are formulas. The example figures are illustrative only.
"""
from datetime import date
from pathlib import Path

from openpyxl import Workbook
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

OUT = Path(__file__).resolve().parent.parent / "public" / "downloads" / "zenith-13-week-cash-flow-template.xlsx"

INK = "161616"
MUTE = "5E5D59"
PANEL = "F4F3F0"
RULE = "CFCDC7"
BLUE = "1F4E9E"  # input convention

F_TITLE = Font(name="Inter", size=18, bold=False, color=INK)
F_SUB = Font(name="Inter", size=10, color=MUTE)
F_LABEL = Font(name="Inter", size=9, color=MUTE)
F_HEAD = Font(name="Inter", size=10, bold=True, color=INK)
F_BODY = Font(name="Inter", size=10, color=INK)
F_INPUT = Font(name="Inter", size=10, color=BLUE)
F_TOTAL = Font(name="Inter", size=10, bold=True, color=INK)
FILL_PANEL = PatternFill("solid", fgColor=PANEL)
FILL_INPUT = PatternFill("solid", fgColor="EEF3FB")
THIN = Side(style="thin", color=RULE)
THICK = Side(style="medium", color=INK)
MONEY = '#,##0;(#,##0);"-"'
WEEKS = 13
FIRST_COL = 3  # C
COLS = [get_column_letter(FIRST_COL + i) for i in range(WEEKS)]  # C..O
TOTAL_COL = get_column_letter(FIRST_COL + WEEKS)  # P

# Illustrative weekly figures (US$), one list per line, 13 weeks each.
EXAMPLE = {
    "Collections from customers": [118000, 96000, 124000, 102000, 131000, 99000, 88000, 121000, 104000, 127000, 98000, 133000, 110000],
    "Customer deposits and prepayments": [0, 25000, 0, 0, 0, 30000, 0, 0, 0, 25000, 0, 0, 0],
    "Other receipts": [0, 0, 0, 0, 0, 0, 0, 12000, 0, 0, 0, 0, 0],
    "Payroll and benefits": [0, 92000, 0, 92000, 0, 92000, 0, 92000, 0, 92000, 0, 92000, 0],
    "Rent and occupancy": [18000, 0, 0, 0, 18000, 0, 0, 0, 18000, 0, 0, 0, 18000],
    "Suppliers and inventory": [42000, 38000, 45000, 36000, 47000, 39000, 44000, 41000, 37000, 46000, 40000, 43000, 39000],
    "Contractors and professional fees": [8000, 6000, 8000, 14000, 8000, 6000, 8000, 6000, 8000, 6000, 8000, 6000, 8000],
    "Software and subscriptions": [4500, 0, 0, 0, 4500, 0, 0, 0, 4500, 0, 0, 0, 4500],
    "Taxes": [0, 0, 0, 0, 0, 0, 95000, 0, 0, 0, 0, 0, 0],
    "Interest and loan repayments": [0, 0, 0, 12500, 0, 0, 0, 12500, 0, 0, 0, 12500, 0],
    "Capital expenditure": [0, 0, 0, 0, 0, 55000, 0, 0, 0, 0, 0, 0, 0],
    "Other payments": [2000, 2000, 2000, 2000, 2000, 2000, 2000, 2000, 2000, 2000, 2000, 2000, 2000],
    "Credit line draw / (repayment)": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
}

RECEIPTS = ["Collections from customers", "Customer deposits and prepayments", "Other receipts"]
PAYMENTS = [
    "Payroll and benefits",
    "Rent and occupancy",
    "Suppliers and inventory",
    "Contractors and professional fees",
    "Software and subscriptions",
    "Taxes",
    "Interest and loan repayments",
    "Capital expenditure",
    "Other payments",
]


def style_row(ws, r, font=F_BODY, fill=None, top=None, bottom=None, fmt=MONEY, first=2, last=None):
    last = last or FIRST_COL + WEEKS
    for c in range(first, last + 1):
        cell = ws.cell(row=r, column=c)
        cell.font = font
        if fill:
            cell.fill = fill
        if c >= FIRST_COL:
            cell.number_format = fmt
        if top or bottom:
            cell.border = Border(top=top or Side(), bottom=bottom or Side())


def build():
    wb = Workbook()

    # ---------------- How to use ----------------
    guide = wb.active
    guide.title = "How to use"
    guide.sheet_view.showGridLines = False
    guide.column_dimensions["A"].width = 3
    guide.column_dimensions["B"].width = 6
    guide.column_dimensions["C"].width = 110
    guide["B2"] = "13-Week Cash Flow Template"
    guide["B2"].font = F_TITLE
    guide["B3"] = "Zenith  |  zenithglobal.io/13-week-cash-flow-template  |  Free to use and share"
    guide["B3"].font = F_SUB
    steps = [
        ("1", "On the '13-Week Cash Flow' sheet, enter the company name, the first week-ending date, today's opening cash, your minimum cash buffer and any undrawn credit line (cells C4 to C8)."),
        ("2", "Receipts: enter cash you expect to collect in the week it lands in the bank. Work from your receivables aging, customer payment habits and expected new sales."),
        ("3", "Payments: enter each payment in the week it leaves the bank. Payroll dates, rent, supplier terms, tax deadlines, loan payments and planned capital spending."),
        ("4", "Credit line: enter any planned draw as a positive number and any repayment as a negative number."),
        ("5", "Read the bottom rows: closing cash, cushion above your minimum, undrawn line and total liquidity. Weeks below your minimum are flagged in red, and the summary shows the lowest week."),
        ("6", "Before you roll: on 'Actual vs Forecast', the forecast columns are plain values. When you first finish the forecast, copy each week's total receipts, total payments and closing cash from the '13-Week Cash Flow' sheet and Paste Special > Values into the forecast columns. They then stay fixed when you re-forecast."),
        ("7", "Every week: enter last week's actual receipts, payments and closing cash in the blue actual columns, and explain any variance over 10% in the note."),
        ("8", "To roll forward one week: add 7 days to the first week-ending date (C5), set opening cash (C6) to the actual closing cash, move the input blocks one column left (copy D:O, paste into C:N), and enter a new week 13 in column O. Paste the new week 13 forecast as values into 'Actual vs Forecast'."),
        ("", ""),
        ("", "Blue cells are inputs. Black cells are formulas; you do not need to edit them."),
        ("", "The figures already in the blue cells are an illustrative example only. Replace them with your own."),
        ("", "This template is a planning tool, not financial, tax or legal advice."),
    ]
    r = 5
    for n, text in steps:
        guide.cell(row=r, column=2, value=n).font = F_LABEL
        cell = guide.cell(row=r, column=3, value=text)
        cell.font = F_BODY
        cell.alignment = Alignment(wrap_text=True, vertical="top")
        guide.row_dimensions[r].height = 15 * (len(text) // 105 + 1) + 3
        r += 1

    # ---------------- 13-Week Cash Flow ----------------
    ws = wb.create_sheet("13-Week Cash Flow")
    ws.sheet_view.showGridLines = False
    ws.freeze_panes = "C12"
    ws.column_dimensions["A"].width = 2
    ws.column_dimensions["B"].width = 38
    for col in COLS:
        ws.column_dimensions[col].width = 12
    ws.column_dimensions[TOTAL_COL].width = 14

    ws["B1"] = "13-Week Cash Flow"
    ws["B1"].font = F_TITLE
    ws["B2"] = "Blue cells are inputs. Example figures are illustrative only: replace them with your own."
    ws["B2"].font = F_SUB

    inputs = [
        (4, "Company", "Example Co."),
        (5, "First week ending", date(2027, 1, 8)),
        (6, "Opening cash balance (US$)", 180000),
        (7, "Minimum cash buffer (US$)", 150000),
        (8, "Undrawn credit line available (US$)", 250000),
    ]
    for row, label, val in inputs:
        ws.cell(row=row, column=2, value=label).font = F_BODY
        c = ws.cell(row=row, column=3, value=val)
        c.font = F_INPUT
        c.fill = FILL_INPUT
        c.number_format = "mmm d, yyyy" if isinstance(val, date) else MONEY
    ws.merge_cells("C4:E4")

    # Summary block
    ws["G4"] = "Lowest closing cash"
    ws["G5"] = "Week ending of lowest cash"
    ws["G6"] = "Weeks below minimum buffer"
    ws["G7"] = "Net cash flow, 13 weeks"
    ws["G8"] = "Closing cash, week 13"
    for r_ in range(4, 9):
        ws.cell(row=r_, column=7).font = F_BODY
        ws.merge_cells(start_row=r_, start_column=7, end_row=r_, end_column=9)

    # Header
    ws["B10"] = "Week"
    ws["B11"] = "Week ending"
    for i, col in enumerate(COLS):
        ws[f"{col}10"] = i + 1
        ws[f"{col}11"] = "=$C$5" if i == 0 else f"={COLS[i - 1]}11+7"
        ws[f"{col}11"].number_format = "mmm d"
    ws[f"{TOTAL_COL}10"] = "13 weeks"
    for c in range(2, FIRST_COL + WEEKS + 1):
        for rr in (10, 11):
            cell = ws.cell(row=rr, column=c)
            cell.font = F_LABEL if rr == 10 else F_HEAD
            cell.alignment = Alignment(horizontal="right" if c >= FIRST_COL else "left")
        ws.cell(row=11, column=c).border = Border(bottom=THICK)

    row = 13
    ws.cell(row=row, column=2, value="Opening cash")
    for i, col in enumerate(COLS):
        ws[f"{col}{row}"] = "=$C$6"  # weeks 2-13 are relinked to the prior closing cash below
    ws[f"{TOTAL_COL}{row}"] = f"={COLS[0]}{row}"
    style_row(ws, row, font=F_HEAD)
    opening_row = row

    def section(title, names, start):
        ws.cell(row=start, column=2, value=title).font = F_LABEL
        r_ = start + 1
        first = r_
        for name in names:
            ws.cell(row=r_, column=2, value=name)
            for i, col in enumerate(COLS):
                cell = ws[f"{col}{r_}"]
                cell.value = EXAMPLE[name][i]
            ws[f"{TOTAL_COL}{r_}"] = f"=SUM({COLS[0]}{r_}:{COLS[-1]}{r_})"
            style_row(ws, r_, bottom=THIN)
            for col in COLS:
                ws[f"{col}{r_}"].font = F_INPUT
            r_ += 1
        last = r_ - 1
        ws.cell(row=r_, column=2, value=f"Total {title.lower()}")
        for col in COLS + [TOTAL_COL]:
            ws[f"{col}{r_}"] = f"=SUM({col}{first}:{col}{last})"
        style_row(ws, r_, font=F_TOTAL, top=THICK)
        return r_

    rec_total = section("Receipts", RECEIPTS, 15)
    pay_total = section("Payments", PAYMENTS, rec_total + 2)

    net = pay_total + 2
    draw = net + 1
    close = draw + 1
    cushion = close + 1
    undrawn = cushion + 1
    liquidity = undrawn + 1
    flag = liquidity + 1

    ws.cell(row=net, column=2, value="Net cash flow")
    ws.cell(row=draw, column=2, value="Credit line draw / (repayment)")
    ws.cell(row=close, column=2, value="Closing cash")
    ws.cell(row=cushion, column=2, value="Cushion above minimum buffer")
    ws.cell(row=undrawn, column=2, value="Undrawn credit line remaining")
    ws.cell(row=liquidity, column=2, value="Total liquidity (cash + undrawn line)")
    ws.cell(row=flag, column=2, value="Status")
    for i, col in enumerate(COLS):
        ws[f"{col}{net}"] = f"={col}{rec_total}-{col}{pay_total}"
        ws[f"{col}{draw}"] = EXAMPLE["Credit line draw / (repayment)"][i]
        ws[f"{col}{close}"] = f"={col}{opening_row}+{col}{net}+{col}{draw}"
        ws[f"{col}{cushion}"] = f"={col}{close}-$C$7"
        # Capped between zero and the facility limit; the check row flags a draw beyond the line or an over-repayment.
        ws[f"{col}{undrawn}"] = f"=MAX(0,MIN($C$8,$C$8-SUM(${COLS[0]}${draw}:{col}{draw})))"
        ws[f"{col}{liquidity}"] = f"={col}{close}+{col}{undrawn}"
        ws[f"{col}{flag}"] = (
            f'=IF(OR(SUM(${COLS[0]}${draw}:{col}{draw})>$C$8,SUM(${COLS[0]}${draw}:{col}{draw})<0),"Check line",'
            f'IF({col}{cushion}<0,"Below min","OK"))'
        )
    ws[f"{TOTAL_COL}{net}"] = f"=SUM({COLS[0]}{net}:{COLS[-1]}{net})"
    ws[f"{TOTAL_COL}{draw}"] = f"=SUM({COLS[0]}{draw}:{COLS[-1]}{draw})"
    ws[f"{TOTAL_COL}{close}"] = f"={COLS[-1]}{close}"
    style_row(ws, net, font=F_TOTAL)
    style_row(ws, draw, bottom=THIN)
    for col in COLS:
        ws[f"{col}{draw}"].font = F_INPUT
    style_row(ws, close, font=F_TOTAL, fill=FILL_PANEL, top=THICK, bottom=THICK)
    style_row(ws, cushion)
    style_row(ws, undrawn)
    style_row(ws, liquidity, font=F_HEAD)
    style_row(ws, flag, fmt="General")
    for col in COLS:
        ws[f"{col}{flag}"].alignment = Alignment(horizontal="right")

    # Fix the opening-cash links now that the closing row is known.
    for i, col in enumerate(COLS):
        if i:
            ws[f"{col}{opening_row}"] = f"={COLS[i - 1]}{close}"

    rng = f"{COLS[0]}{close}:{COLS[-1]}{close}"
    ws["J4"] = f"=MIN({rng})"
    ws["J5"] = f"=INDEX({COLS[0]}11:{COLS[-1]}11,MATCH(MIN({rng}),{rng},0))"
    ws["J6"] = f'=COUNTIF({COLS[0]}{cushion}:{COLS[-1]}{cushion},"<0")'
    ws["J7"] = f"={TOTAL_COL}{net}"
    ws["J8"] = f"={COLS[-1]}{close}"
    for r_ in range(4, 9):
        ws[f"J{r_}"].font = F_TOTAL
        ws[f"J{r_}"].number_format = MONEY
    ws["J5"].number_format = "mmm d, yyyy"
    ws["J6"].number_format = "0"

    red = PatternFill("solid", fgColor="F6D5D2")
    ws.conditional_formatting.add(
        f"{COLS[0]}{cushion}:{COLS[-1]}{cushion}", CellIsRule(operator="lessThan", formula=["0"], fill=red)
    )
    ws.conditional_formatting.add(
        f"{COLS[0]}{flag}:{COLS[-1]}{flag}", FormulaRule(formula=[f"{COLS[0]}{cushion}<0"], fill=red)
    )
    ws.conditional_formatting.add(
        f"{COLS[0]}{close}:{COLS[-1]}{close}", FormulaRule(formula=[f"{COLS[0]}{close}<$C$7"], fill=red)
    )
    ws.print_title_cols = "A:B"
    ws.page_setup.orientation = "landscape"
    ws.page_setup.fitToWidth = 1
    ws.sheet_properties.pageSetUpPr.fitToPage = True

    # ---------------- Actual vs Forecast ----------------
    av = wb.create_sheet("Actual vs Forecast")
    av.sheet_view.showGridLines = False
    av["B1"] = "Actual vs Forecast"
    av["B1"].font = F_TITLE
    av["B2"] = ("Forecast columns are values: paste each week's forecast here as values before you re-forecast or roll. "
                "Enter actuals each week (blue) and explain any variance over 10%.")
    av["B2"].font = F_SUB
    heads = [
        "Week", "Week ending",
        "Receipts: forecast", "Receipts: actual", "Variance", "Variance %",
        "Payments: forecast", "Payments: actual", "Variance", "Variance %",
        "Closing cash: forecast", "Closing cash: actual", "Variance",
        "Note",
    ]
    av.column_dimensions["A"].width = 2
    for j, h in enumerate(heads):
        col = get_column_letter(2 + j)
        av[f"{col}4"] = h
        av[f"{col}4"].font = F_LABEL
        av[f"{col}4"].alignment = Alignment(wrap_text=True, horizontal="left" if j in (0, 1, 13) else "right")
        av[f"{col}4"].border = Border(bottom=THICK)
        av.column_dimensions[col].width = 13 if j not in (13,) else 40
    av.column_dimensions["B"].width = 7
    av.row_dimensions[4].height = 28
    # Forecast columns hold values (the example's forecast), so a re-forecast or roll does not overwrite them.
    forecast_rec, forecast_pay, forecast_close = [], [], []
    cash_ = 180000
    for i_ in range(WEEKS):
        rec_ = sum(EXAMPLE[n][i_] for n in RECEIPTS)
        pay_ = sum(EXAMPLE[n][i_] for n in PAYMENTS)
        cash_ = cash_ + rec_ - pay_ + EXAMPLE["Credit line draw / (repayment)"][i_]
        forecast_rec.append(rec_)
        forecast_pay.append(pay_)
        forecast_close.append(cash_)
    for i, col in enumerate(COLS):
        r_ = 5 + i
        av[f"B{r_}"] = i + 1
        av[f"C{r_}"] = date.fromordinal(date(2027, 1, 8).toordinal() + 7 * i)  # value, so a roll does not shift it
        av[f"C{r_}"].number_format = "mmm d"
        av[f"D{r_}"] = forecast_rec[i]
        av[f"F{r_}"] = f'=IF(E{r_}="","",E{r_}-D{r_})'
        av[f"G{r_}"] = f'=IF(OR(E{r_}="",D{r_}=0),"",F{r_}/D{r_})'
        av[f"H{r_}"] = forecast_pay[i]
        av[f"J{r_}"] = f'=IF(I{r_}="","",I{r_}-H{r_})'
        av[f"K{r_}"] = f'=IF(OR(I{r_}="",H{r_}=0),"",J{r_}/H{r_})'
        av[f"L{r_}"] = forecast_close[i]
        av[f"N{r_}"] = f'=IF(M{r_}="","",M{r_}-L{r_})'
        for c in "BCDEFGHIJKLMNO":
            cell = av[f"{c}{r_}"]
            cell.font = F_INPUT if c in "DEHILMO" else F_BODY
            if c in "DEHILMO":
                cell.fill = FILL_INPUT
            cell.border = Border(bottom=THIN)
            if c in "DEFHIJLMN":
                cell.number_format = MONEY
            if c in "GK":
                cell.number_format = "0.0%"
    for c in ("G", "K"):
        av.conditional_formatting.add(
            f"{c}5:{c}17", FormulaRule(formula=[f'AND({c}5<>"",ABS({c}5)>0.1)'], fill=red)
        )

    # Totals
    tr = 5 + WEEKS
    av[f"B{tr}"] = "Total"
    av[f"D{tr}"] = "=SUM(D5:D17)"
    av[f"E{tr}"] = '=IF(COUNT(E5:E17)=0,"",SUM(E5:E17))'
    av[f"H{tr}"] = "=SUM(H5:H17)"
    av[f"I{tr}"] = '=IF(COUNT(I5:I17)=0,"",SUM(I5:I17))'
    for c in "BCDEFGHIJKLMNO":
        av[f"{c}{tr}"].font = F_TOTAL
        av[f"{c}{tr}"].border = Border(top=THICK)
        if c in "DEHI":
            av[f"{c}{tr}"].number_format = MONEY
    av.freeze_panes = "D5"

    dv = DataValidation(type="decimal", allow_blank=True)
    dv.error = "Enter a number."
    av.add_data_validation(dv)
    dv.add("E5:E17")
    dv.add("I5:I17")
    dv.add("M5:M17")

    wb.active = 1
    from openpyxl.workbook.properties import CalcProperties
    wb.calculation = CalcProperties(fullCalcOnLoad=True)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    wb.save(OUT)
    return OUT, close, cushion, rec_total, pay_total


if __name__ == "__main__":
    out, close, cushion, rec_total, pay_total = build()
    # Check the example: replicate the formulas in Python.
    cash = 180000
    used = 0
    low = None
    below = 0
    for i in range(WEEKS):
        rec = sum(EXAMPLE[n][i] for n in RECEIPTS)
        pay = sum(EXAMPLE[n][i] for n in PAYMENTS)
        cash = cash + rec - pay + EXAMPLE["Credit line draw / (repayment)"][i]
        below += cash < 150000
        low = cash if low is None else min(low, cash)
        print(f"week {i + 1:2d}: receipts {rec:>8,} payments {pay:>8,} closing {cash:>9,}")
    print(f"lowest {low:,}; weeks below minimum {below}; closing row {close}, cushion row {cushion}")
    print(f"wrote {out}")
