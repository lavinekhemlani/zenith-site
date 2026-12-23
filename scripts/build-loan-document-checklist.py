"""Build the free business loan document checklist (public/downloads/zenith-business-loan-document-checklist.xlsx).

    python3 scripts/build-loan-document-checklist.py

Same rows as the documents table on /credit-readiness-score. Blue cells are for the borrower to fill in.
"""
from pathlib import Path

from openpyxl import Workbook
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

OUT = Path(__file__).resolve().parent.parent / "public" / "downloads" / "zenith-business-loan-document-checklist.xlsx"

INK = "161616"
MUTE = "5E5D59"
RULE = "CFCDC7"
BLUE = "1F4E9E"
F_TITLE = Font(name="Inter", size=18, color=INK)
F_SUB = Font(name="Inter", size=10, color=MUTE)
F_HEAD = Font(name="Inter", size=10, bold=True, color=INK)
F_BODY = Font(name="Inter", size=10, color=INK)
F_INPUT = Font(name="Inter", size=10, color=BLUE)
F_TOTAL = Font(name="Inter", size=10, bold=True, color=INK)
FILL_INPUT = PatternFill("solid", fgColor="EEF3FB")
FILL_DONE = PatternFill("solid", fgColor="F4F3F0")
THIN = Side(style="thin", color=RULE)
THICK = Side(style="medium", color=INK)
WRAP = Alignment(wrap_text=True, vertical="top")

# (document, what it shows the lender, period to cover, source)
DOCS = [
    ("Loan proposal", "Amount, use of funds, how and when it is repaid, and expected cash in and out.", "Now", "Chase checklist"),
    ("Business tax returns", "Signed federal returns. Most loan programs ask for three years.", "Last 3 years", "Chase checklist"),
    ("Personal tax returns for each principal", "For you and the other principals of the business.", "Last 3 years", "Chase checklist"),
    ("Year-end financial statements", "Income statement and balance sheet, reviewed or audited if you have them.", "Last 3 years", "Chase checklist"),
    ("Year-to-date profit and loss and balance sheet", "Dated to the same month-end.", "Current year", "Chase checklist"),
    ("Bank statements", "Business accounts, plus personal statements for owners with more than a 20% stake.", "Ask the lender", "Chase checklist"),
    ("Schedule of existing borrowings", "Each lender, balance, rate, payment, maturity, security and covenant headroom.", "As of today", "SBA Form 1919; common lender request"),
    ("Personal financial statement for each major owner", "Assets, liabilities and income. Owners of 20% or more generally guarantee an SBA loan.", "As of today", "SBA Form 413; 13 CFR 120.160"),
    ("Business and personal credit reports", "Pull your own first.", "Current", "Chase checklist"),
    ("Legal documents", "Articles, operating or partnership agreement, licenses and registrations, lease or deed.", "Current", "Chase checklist"),
    ("Collateral documents", "Property details, equipment lists, receivables and inventory reports.", "Current", "Chase checklist; common lender request"),
    ("Receivables and payables aging, top customer contracts", "Tests collateral, concentration and contracted revenue.", "Last 12 months", "Common lender request"),
    ("Financial projections", "Monthly, with the loan payments in them and a downside case.", "Next 12 months or more", "Chase checklist; common lender request"),
]

SOURCES = [
    ("Chase, Business loan application checklist", "https://www.chase.com/business/knowledge-center/start/business-loan-application-checklist"),
    ("SBA Form 1919 Borrower Information Form (effective 19 March 2025)", "https://www.sba.gov/document/sba-form-1919-borrower-information-form"),
    ("SBA Form 413 Personal Financial Statement (effective 13 February 2025)", "https://www.sba.gov/document/sba-form-413-personal-financial-statement"),
    ("13 CFR 120.160 (Cornell LII)", "https://www.law.cornell.edu/cfr/text/13/120.160"),
    ("Zenith Credit Readiness Score", "https://zenithglobal.io/credit-readiness-score"),
]


def build() -> None:
    wb = Workbook()
    ws = wb.active
    ws.title = "Checklist"
    ws.sheet_view.showGridLines = False
    widths = {"A": 5, "B": 40, "C": 58, "D": 18, "E": 30, "F": 14, "G": 36}
    for k, v in widths.items():
        ws.column_dimensions[k].width = v

    ws["B1"] = "Business loan document checklist"
    ws["B1"].font = F_TITLE
    ws["B2"] = "The documents a lender will ask for. Set each status to Ready, In progress or Missing. Every lender adds its own requests."
    ws["B2"].font = F_SUB
    ws["B3"] = "Zenith Group, zenithglobal.io/credit-readiness-score. Free to use. Not an offer of credit."
    ws["B3"].font = F_SUB

    head = ["#", "Document", "What it shows the lender", "Period to cover", "Source", "Status", "Notes"]
    r0 = 5
    for i, h in enumerate(head):
        c = ws.cell(row=r0, column=1 + i, value=h)
        c.font = F_HEAD
        c.border = Border(bottom=THICK)
        c.alignment = Alignment(vertical="bottom")

    dv = DataValidation(type="list", formula1='"Ready,In progress,Missing"', allow_blank=True)
    ws.add_data_validation(dv)
    for n, (doc, what, period, src) in enumerate(DOCS, start=1):
        r = r0 + n
        vals = [n, doc, what, period, src]
        for j, v in enumerate(vals):
            c = ws.cell(row=r, column=1 + j, value=v)
            c.font = F_BODY
            c.alignment = WRAP
            c.border = Border(bottom=THIN)
        for col in (6, 7):
            c = ws.cell(row=r, column=col, value="Missing" if col == 6 else None)
            c.font = F_INPUT
            c.fill = FILL_INPUT
            c.alignment = WRAP
            c.border = Border(bottom=THIN)
        dv.add(f"F{r}")
        ws.row_dimensions[r].height = 30

    last = r0 + len(DOCS)
    ws.conditional_formatting.add(
        f"A{r0 + 1}:E{last}", FormulaRule(formula=[f'$F{r0 + 1}="Ready"'], fill=FILL_DONE)
    )
    tr = last + 2
    ws.cell(row=tr, column=2, value="Documents ready").font = F_TOTAL
    ws.cell(row=tr, column=3, value=f'=COUNTIF(F{r0 + 1}:F{last},"Ready")&" of {len(DOCS)}"').font = F_TOTAL
    ws.cell(row=tr + 1, column=2, value="Still missing").font = F_BODY
    ws.cell(row=tr + 1, column=3, value=f'=COUNTIF(F{r0 + 1}:F{last},"Missing")').font = F_BODY

    sr = tr + 4
    ws.cell(row=sr, column=2, value="Sources").font = F_HEAD
    for i, (label, url) in enumerate(SOURCES, start=1):
        c = ws.cell(row=sr + i, column=2, value=label)
        c.font = F_BODY
        u = ws.cell(row=sr + i, column=3, value=url)
        u.hyperlink = url
        u.font = Font(name="Inter", size=10, color=BLUE, underline="single")
    ws.freeze_panes = f"A{r0 + 1}"
    ws.print_title_rows = f"{r0}:{r0}"
    ws.page_setup.orientation = "landscape"
    ws.page_setup.fitToWidth = 1
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.page_setup.fitToHeight = 0

    OUT.parent.mkdir(parents=True, exist_ok=True)
    wb.properties.creator = "Zenith Group"
    wb.properties.title = "Business loan document checklist"
    wb.save(OUT)
    print(OUT, OUT.stat().st_size, "bytes")


if __name__ == "__main__":
    build()
