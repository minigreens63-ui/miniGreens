import csv
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak
from reportlab.lib import colors

rows = []
with open("tea_cup_image_prompts.csv", newline="", encoding="utf-8") as f:
    reader = csv.DictReader(f)
    for r in reader:
        rows.append(r)

doc = SimpleDocTemplate(
    "Mini_Greens_30_Blend_Image_Prompts.pdf",
    pagesize=A4,
    leftMargin=18 * mm,
    rightMargin=18 * mm,
    topMargin=18 * mm,
    bottomMargin=18 * mm,
)

styles = getSampleStyleSheet()
title_style = ParagraphStyle(
    "TitleStyle", parent=styles["Title"], fontName="Helvetica-Bold",
    fontSize=18, textColor=colors.HexColor("#1b5e20"), spaceAfter=4,
)
subtitle_style = ParagraphStyle(
    "SubtitleStyle", parent=styles["Normal"], fontName="Helvetica",
    fontSize=10, textColor=colors.HexColor("#444444"), spaceAfter=16,
)
heading_style = ParagraphStyle(
    "HeadingStyle", parent=styles["Heading2"], fontName="Helvetica-Bold",
    fontSize=12, textColor=colors.HexColor("#1b5e20"), spaceBefore=2, spaceAfter=4,
)
body_style = ParagraphStyle(
    "BodyStyle", parent=styles["Normal"], fontName="Helvetica",
    fontSize=9.5, leading=13, textColor=colors.HexColor("#222222"), spaceAfter=14,
)

story = []
story.append(Paragraph("Mini Greens Company", title_style))
story.append(Paragraph(
    "Image Generation Prompts &mdash; Tea Cup Hero Photos for All 30 Blend Labels",
    subtitle_style,
))

for r in rows:
    heading = f"{r['No']}. {r['Blend Name']}"
    story.append(Paragraph(heading, heading_style))
    story.append(Paragraph(r["Image Prompt"], body_style))

doc.build(story)
print("done")
