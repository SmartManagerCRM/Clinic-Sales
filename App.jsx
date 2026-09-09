import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import {
  LayoutDashboard, Building2, Handshake, Target, Activity as ActivityIcon,
  BarChart3, Search, Plus, X, Phone, Mail, MessageCircle, Users, ChevronRight,
  Download, FileSpreadsheet, FileText, Pencil, Trash2, Filter, Globe,
  TrendingUp, Clock, Stethoscope, ChevronDown, Check, Star, ExternalLink,
  Upload, CornerDownLeft, AlertCircle, LogOut, Menu, Lock, Eye, EyeOff
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, FunnelChart, Funnel, LabelList, Cell, PieChart, Pie, Legend
} from "recharts";
import Papa from "papaparse";
import * as XLSX from "xlsx";

/* ============================== DESIGN TOKENS ============================== */
const C = {
  navy: "#0B2A4A",
  navyDeep: "#081D35",
  navySoft: "#12395F",
  teal: "#0E4F5C",
  green: "#1E8A6E",
  greenDeep: "#146B54",
  greenTint: "#E7F5EF",
  greenTint2: "#D3EEE3",
  white: "#FFFFFF",
  bg: "#F5F8F7",
  card: "#FFFFFF",
  ink: "#0B2A4A",
  slate: "#5A6B7B",
  slateLight: "#93A3B0",
  border: "#E2E9E6",
  amber: "#C77D14",
  red: "#C63B3B",
  gold: "#B8923A",
};

const STAGE_COLORS = {
  "New Lead": "#93A3B0",
  "Contacted": "#4E86B0",
  "Meeting Scheduled": "#3C79C9",
  "Demo Completed": "#0E4F5C",
  "Proposal Sent": "#B8923A",
  "Negotiation": "#C77D14",
  "Free Trial": "#3E9C82",
  "Customer": "#1E8A6E",
  "Lost": "#C63B3B",
};

const STAGES = Object.keys(STAGE_COLORS);
const PARTNER_STATUS = ["Active", "Prospective", "Inactive"];
const PARTNER_CATEGORY = ["Reseller", "Referral Partner", "Technology Partner", "Consultant", "Distributor"];
const ACTIVITY_TYPES = ["Call", "Email", "WhatsApp", "Meeting", "Demo"];
const ACTIVITY_STATUS = ["Completed", "Pending", "Overdue"];
const SALESPEOPLE = ["Sarah Chen", "Ahmed Al-Farsi", "Maria Santos", "James Wright", "Layla Hassan"];
const SPECIALTIES = ["General Practice", "Dental", "Dermatology", "Pediatrics", "Physiotherapy", "Ophthalmology", "Cardiology", "Orthopedics", "Aesthetics", "Multi-specialty"];
const COUNTRIES = ["Saudi Arabia", "United Arab Emirates", "Egypt", "Jordan", "Qatar", "Kuwait", "Bahrain", "Oman", "Lebanon", "Morocco"];
const PLANS = ["Starter", "Growth", "Professional", "Enterprise"];

/* Official SmartManager Clinic logo mark, embedded as a data URI so it always
   renders correctly regardless of hosting (Vercel, local file, etc.) */
const DEFAULT_LOGO = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACHCAYAAADeO1FzAAABCGlDQ1BJQ0MgUHJvZmlsZQAAeJxjYGA8wQAELAYMDLl5JUVB7k4KEZFRCuwPGBiBEAwSk4sLGHADoKpv1yBqL+viUYcLcKakFicD6Q9ArFIEtBxopAiQLZIOYWuA2EkQtg2IXV5SUAJkB4DYRSFBzkB2CpCtkY7ETkJiJxcUgdT3ANk2uTmlyQh3M/Ck5oUGA2kOIJZhKGYIYnBncAL5H6IkfxEDg8VXBgbmCQixpJkMDNtbGRgkbiHEVBYwMPC3MDBsO48QQ4RJQWJRIliIBYiZ0tIYGD4tZ2DgjWRgEL7AwMAVDQsIHG5TALvNnSEfCNMZchhSgSKeDHkMyQx6QJYRgwGDIYMZAKbWPz9HbOBQAABPPElEQVR42sW993cbSdIleiOz4AF6iqS8KO/azXx7zv7/57y3b7/pHnlDURIlURIlegPCVGXG+yFtFQok1d2zyzmalkgQqKrMDHPjxg0aporhvkiHv0KA7U+YGWAGMyCIQEQAASCAocy/3buEdwP5b/HId/JfFP2d7b+Lryn/IhKF32UQwVyv/ZZ5DeV+j0c+naFZAxT9hOkMFwAwBMi+I4PM54/cCoNBucsgNi9gYlD0Wf775jdGrluDQWR+xkwgABoEaGGvgux9m8+j6FLcWjEzmAjJ2Btjc1EMBmsNZgYJt/Bk/kBBQ4W7JDK/hxPWt7jO4/YD2885cbMABF3+5hQ9dNb+V2lkI3D0EWM+i8ZfLwPQpBHvcYp/z68Hl26esJHD+xJF+zD6gWCCEmbhyG5wIch8nrYnUufvxV8Lm/VhdyX22ydsAPdLGsIeMgWNodYYDPs46h6jNzzGIOthOBggzZR5nFy+4GS/b68DRGT+DoApXgSyp5hG9wTRCReL6APYWq1w74hOH0UWxlk58g/71AMPdqdqzL1y7uhT6RkYfQ2HayFyBhaI/84EJg0IY4UrSQWNWgO1SgPNWhONWhNVWYUgAZDwz4CZ86cuupgkHHjObW32W4khEgkmgtYphpxit7ePje8b2Nj5hu39LRwcHCDLFNIsNWeOKCwLw5ur+CkWT+LoP8t+Tjljg8ic+cfK+UfM7K6HopWzxprDop+0oHmXQ3lDQ1xyujk2pCjbW8xjzlzwrsYR28NCJCCshZVSQgiBWq2Omek5zE3N4NzcAuaTcxBViUQQpABUqo1rYYYQEvZh+eslkuMtgGaGEECmFPrHx+hlfewc7mB3fxcbWxv49HkdG9vfsHO4i8OjQ6RpCm1dhT+M1pSZh1SyuFTcmIVTLyg8dC4xo0T+NLP3QOyvIfw3LB47a+TcQvy4KdoELOwKcy4sCFbMXq21ODkrwjziz4oWrWwDaDFqNUlQtBkIEgRBAiQI9UYDUxMzmJ6cwtL8Ei4snMfM5BxmJqYx0Z5EVVRQFTUIkVhXxyM7MYl3to4eHBNDJgmU1Njd28HHr+t4++ktXqy+wufv6/i+s4Xdg10M0mMMh0Mws//9eMszABIcLeSYI1F2wnKmmc1ic2QNShY7XiS7a4ILiL5EtBDu3UuW5ARXQN6neqsWbdRiHOg2c97iFiwARRfF8eeEbUo+uCPIRKJaqaPdaGFueg7zU3NYvrKMuzfu4ur5ZSzMLaLWqgEa4IyjDRttAOOLbQQcfSmtcNjrY/9oH+/X1/D63QqevXmOp6+f4cv2F+we7aHXOwY4hdJciGAoLBxZnwybPXjHnIt07H6g0nzAP2Aejax9DM9hh+c3BUX7Lc5WtH1N7H8p77NJezczGgiYDcnCReUUxa7R/ftL4HxyMyYgZeZwn4WNUkxQhBAAESpUwUR7ArMT09ja38QwG2LYNxY5WZBoyBaqsubf138OAYnfwdougDAn//D4CB83PuH9x3d4/Poxnq88w/rmZ2xsf8Nh/wB9NYROMjBrf0/Cmlgm9ts17GD2hz56VM5Th5QzfoAFj8pR6BQekDbrqt0D1sFA2O8ZKy1yvlnEkT+ba3LX4hKDvDXiEftsLKV9MyKf5jF04ffNBi9b8LCXGRBmkb251lGWQiFLZyYb9GsAAikyHPWPzMLrIY66XWxsbGD/eA+DYR9LcxcxP3kO1aQKnekoHdVINDIQEwSb3cRaQUuNg94h3nxcxePnj/D7sz/w/M1THPT2MVADZMggpIAWDBYMEubmFEXWWZQEnRTv9JC3m8BRRIlAOMmMYM65sAwiPhGiJLUTkUVlHR4uANY0GmAijiOCmUf0yVT4NzsD4U+5MVVUcA8uFSSisYiI2zjM2hxIcoGNebUSNjVns4iaTYqrWCFLUxymhzg6OsT379/xffM7qCpQrdUgkwo6nQ6SSgVaMEib2IlZIWGtARYQ0jzw3qCPbreLj58/4NXKSzx7+RxfNr7g8OgIg2wASghSSjAxhBBg0sF8O+BBUM4vclm0z+GkAQKaQubhQruQR3M+XSsAOCG24WDmqcTPRqeQTkj5KI45Crs3bID8BvIBpoieRcENxumnLsQJOfjCWU0fR1EEc8WGi61rNBu1kgho1uj2jrG9u4XVt6toJS3UUMdkcxKYBOpJDdWkBlaA1ozERc2CGJCEXtbD1+0NvP34Ds9fP8fzV8+xd7SL/qAHLTQSkZgNAAaThqbowYj8gyVBBiTJ4XThJMXpWx4IYY8TxDFlaeDExTTM7e4oDohQNvd9wllQvtPRSJeO8rhQkUxAraFHNuDI7ygdfmafj8+iOIqhOLgasDAuU5pDrDOFVKXYPdjD6toqdMpoN9pYmF9ErVJFdXIORIBm5bIAAy4SARll2Dvex7tP7/Dm4xusf1vHzv42hjoFCJBJMpLKsOA8WuZiAOGeIXlbHS+Utr671MN6xIrzp/Is0CzGo475DaRPAEE5yhXoxMyAHQhMUcpJBIaGoCi7oAKQRSXIa3zBHiZ2bx2sI1Oc25rUWwgycY6F6jOdYu9wD+sbn7D+bR3r3z6i3WxjotVBo1IDkXn+iYumFTRYMHaOdvDq/Su8evcSm/ubGOgBQIwkkd7fs3uYEdSphblAIfLJrCZ1Iqxfeqo1597LWSnKASx50CeH+LEYSQvHXUPZ5/sDGWUaROFhx6mZ99PRRjVukXxw5wNjDsFh8WNNVC7c6fDAFBHl3QVr7yIYJiYgIrBmaCgIwahUJIgk+sMetne3sL6xjg9fPmJ2chbnzy1isjlhXZJNA8FApoYYcoad/R2sff2AjxufTBSpBqhUEiQyAaC8ZRQ2ZGHBebNG+nQ4DSenOP7navS0FSFWl+oxn1R4+AtfDsUkFGKAUSwjbwnYbwKOFtNdYwiCw8alGA+wph8+QOZglCI35lI6YyEkBAmwNP59OBxCK8bm3ja+fPuCC+cu4qB7hKnONCQEJBESQSZcPx4OsNfbx/edTWzubmL3cAdDNYRIAFgU0WDQAcemQnTLFIcrweSLEtPNzLlqIbMYU9QhX8XiGNun8OD4jJXD04AnHx9YFxR+xKWvjyFvLnNmFOXcdmXJLy75m4gqEyHesd8V8WZijjAwG6gKc62CBUib5yWFgCAgs+De8aCHja1NbO5s4eBoH73+HJqVBhIpLRAEoN/vY/dgH7v729je28Le0R76qg8tAGkhUUGjDztEylxeoiH2ORpzSRHWrmb5uRXwdSLO17ig4yzi7zv1blEFBFQu9RuzcQhjsQLtTXY+bopxDi5kNCO4ASMHMHncwmcVwm9WdhYDwgNRzMBx7xi7e7vY3t/F/tEhjns91GQVghK7AYjRSwfYPtjB7tEe+moAzZlxNdIEHTphY16YwUIb8x8BXUxFi2hr1hwhclyyQWxEWx5whyPv0sVQ3jwptOCxlbyTXsGULw/QmDq2eWbIBW1E+QXkGJSyWQlRceOPQthFhxcWXptTH1VOyboDElHWY92ygIBMBLQGBtkQR/0ujnpdHA976GcDA9sTIQElyHiAw0EXO4fb2D8+QH/Qh9LK7GGhwYLAgpFSZj5CmNKvJo6gX0tL4EIWxY7gUFzMqALH47D4ojs+i6lne+qEv4ayWEPTKEaQS+fGpJ0mKItxBZ0PTt0J5igldVlNDg3mE7atWWTt3QHn8RAZ1zu1if4VgYQAkzQHlgy5hQSg9ABHw0Mc9Q9x1O+i1+8ha6VgbiIBMaA10myAwbCP4XCALEvNDhHsIWJtoUOm6PLppAAvqoSVVMDKouCTABpX2x4X0McBVij15H82lhNkF3+kEEVcgG3JB2G5kvcpGSiYc1dEY8guuiS+LMYoZY9HACApTJrJZCqIRCZm0wStGSrLkKoMWZZBa+VrP4l7qtoSPdJsaKFGbXaRhXuF0C70s+aeSwkaPGKb4wU5iQbEZ8oW+E/5dYxQb4idGaeRE8klFpko+DhX84ArV/Pptf5RWILP6rmilaacBfVJAQGkrdWzdRiGNv90Ka1SUEpBa+0XnwIlzJgSrZVdfPc/B+06f8/ex/haOY1PsnMLNwbFK4L5AdaNNsoZACBmLrUeXKBjOTfCFPx2nH4RYcRiEeXhY03lsYNgoJQS4ACx+Dog8jWFmONABWsoihYsn6GInHuz66ONtSZJYKEj2FwHv+ssADM8mYOjOzf+zvkSYYAMUR5McZyjFW5ea10O4Ub0sBDlMyKs44di/OImG90QeRPKlMs2fd3FAz068r1RpOo2aBFU5sJi5zc4RXeiR90TcQQPU7CmVHCjImwYEYFN5rTb1wlAE0EkFCqiwmIaFKWgZgM400aFh0gFvJtL4mkq0LBO4HiN8OGCafboWsGOMorW4M/iwFG9rcwDiQi5iCwaiYAyUGE3jlSKC96NfDXTVN+KnDifGRHlTi9RXJr2rw7WjMLhcOCwdlbAWTTBntTEFr/J8yHD5STxDmVmsDaFB4v3Bgy+APn7lKQAz1KBWFG2qEA5Qa7cTZyJq3nGDTBa6CncXkQ9LGTmlLcacS7DMWElekjOslEJTdq4LPawNwlRYOwUK6LBPTDlTo/fDUzapuQiLLqnEcWLz5b1DSRmm1iTrMnUyRl+E5AtiLhgKZfXI6CCJ/l4ivx7ebZwehB4YnZwSnmXS8CaeEG54Oe5SORxEf8Y30/RsyA2RR8Cn1hMpFMo78Eok+dXRrlnOO0unhCUZ9O7CFE7Uql1cyK/oZPYtjDHUSaHDyjS49ltCB0KQz/on3P3rE8/5idtgrLDfVrcqKM0i3KFnDwdO44KiULOoOJsh2JrGVuGUNbmshsnFw9QboGFs5ZEedYQ5elQvkHH9Qi4jSoiN2S5CKGMwjkLneSYOhzX5Q0IFJMqleelR+BOrqorTCTsavTWfusxMA9FNp7Omt+dYQ+Ehxk2aDjhZvFH6F7kMgOyUGyB6+BKtnaBBUXVUJs5hZPFvq/H0+3H3GC+sylPOCFbpvfYg/MzI9dvEVISFgYWYDINPYaQypY+ZgpLcadUSYE/XhxDDwfn809zDQx9Ao+e4zo30w+XYv8Mfu9N9SnZwKmWJIZ1KcIwnP9FHtEiIsu7j8yLBX/YAmmCT7927U+qo5UJyzeM4HYxClCzBeyYtQliSYO0WWi2XUs85r6TwD9gT+0md4qLD9IhcVxWfzOnP+fS+VSo8G9b/B8GhIo/sKc/V+0DexM9rgRMwvL0SfiNzgUMjJlBik+8fiaApHnAwlkhQRDCwNaOqs85fmKhlBRlCN5KFFBQKgToyWhuzh4pI7a4tz3F5OMF9tGnM+4i4J4+sirLuOgvIHp/Os44aReULD5H6YCIHi5TAc20L9TWNRiSje3P0+Y5cK434eRr19bka7v40IYIqh31XMTpKJVaLrZNOAJR91SU5hfNR5Lb7QXgwiw6I8e35FGL4HNsjDf3fyZT+7MLP758y2e6FHcLkkZrD1HBFgQBlWZgxeBMAco8eAHpD1NoQ+CR+M9DAe7ZUoAG4iyFEgAJgRIBKckXrYp4gWuFO1NA5bKAmGxBtpNWx/1jtr7s/d3YQo/L5WkEBQhEzJLEh88e9fMJNeByP8/jsQhBIwfJ9+Y5E+y6jyi6XzIFFsESBIGEJGRiYoCEJCQn5nnFrWxE0FH/RA4/jHsgLGRryu7Gp2vSSJEhRWoqtJbLBwoMZH847Y+EEDarixpmLDLp/u2SxoQQ9f9rDdZsIFCOLIImX4okctz0ADIEGFj4VERH3UI0pmAkIvr0jwaEJ/3eWYM+KpA0R4yXw0JElH6zgICEShUSkpjtTGGmPYWpzjSmO7OoyRqEjcq19dsm8xBRKmlNvOv9IwFTvDNKA0Ik0EphmA1wPDzGt73v2Nj5hqPBEbrDIwyzAUQiIkKq2ReCyfdXnNUOJ6EubwLA0IzBgGZPZnR1/XxlLr/4hEIrMhepVdHuL/So/QjIQ38FGiQa7fYak6qyTdOkb71nE10rAjJCtVbF/OQCrl+4hguL53Fh/hKatRYkSwdwQJPTVQgdviQEhEX+SBhat7B/iAWEkFA6RW/Yx97RDl59eA0pE3zZ/or+sA+ooenJYDbsYyFMY4/DaApdUCdugNCbA68C4k+uK2rYWvh4uieN9cdiDGfPt5HxfyIc/MHTPw5LsIAXWdhbMKAyjYqooNVuY2F2AXeW7+DB8j1cXLyAhZklNKst21IofPVUSJfvCx/l+6DTB58ESQKsGFIIKK0wUEPs9/cgqxXD+69IDNIeVJZCKWXfOyy+R/1wEum9sAEcYKHBUKyhFQIkLC2ubDeHZNjMgC1IYpExn/7oEQc/bnlZnGL6icbGiKXxAbM3pUw6egudx/qpELPYJkuyPDzhXB8TpK/gmcXJMgU1UKjUK5hvn8Pywg08vP4z/vngH1iaXcRcexY1US/ch7bXKvL08ZIOJYrAOA0FxRpH2TEqsopKpQrNGbZ2N3F0dASoFEM1hHQ0fN9Dp0GchPdnYWjymqAdzG3xDCYg4YjT6d6DfS0gWAbJUR3AVlA8S+YM9If/O18/bl3YQtMiUjDxpWJmsNIgSLTqbUx3ZjE/vYCluYs4NzmHyVoHVVmN0GC2QTTZeh2dAmHbDiJoW4YXqOkmFqYOsNPdw8zEPNq1FiqigixT0DZek178IQaxcuyB4JWDQAIAMo0hoWgTv0p7P+Yy/fwJ5zx8HEPNxZyf/ib//cO1gZMKLpGQRYHi5R0fsa/Ta6c5ZPd/pVZBrZWg2Wqi3eqgVq3ZBo2oMCbivC/GBDgn3hQfNIa20T4gpDletUoVnXoLrVoD9aSOmqxgwH2QAoQWvurDlh7Cpx2KqIgrOMofwx/4FMLEASKEyUwG3syZi1ATp/HF4P8LwM/Zr6RIO3Ot35YcF6JtYeKBoeqj1+/iuH+MbvcYw0FqYCOG4eiTMAGjrba68ivZ+Ec4yjdbjEAztGLftAkFkCZICFRFBY1qA41qA1VRgdACQgubjgYCqsPozsSgCoygMjiJff6vNbxIlOOJEtikNQycvYrz953+HwwDS92Brxj6exA5inuofQNKO1yekNQkFBQ2t76jVqnh/Nwq5lsLwCWN1lITlaQCrQOJlV06LArtYzEu4WB4bYy/UgoahERWPMQsbAu/AEGSNNG+dtoHFGEVP/aV+PyWyFSPtOONmYtnsM3pCTKKAUgbjDrftXs2RC7W8fmzOMDJ+7r4MMZsgtCc40EVjkQtdMTlz7SCIEKlmkBphZ3DHZAAVtdWMF2fRkUSJjodcGsaAgICiVHrYh20jlytSOvAL3RUPDYO1pE2HdbiS+/WKxuLEoAqh0jCdvtqpzLAcWd0LGMjcuBTkoMmy2IokY9Q/w4cv7Qd6wxvymfADcizkAtUrh84HTFXMJRzAWYJFkBmffRR/whvv74DWOB4eITjXhdXz1/F+fkLmOxMgVigIpMIHNOlGz4gdBqAikibykTuESVMR5tcO7vl0EE2EQBxzNjmHKZXXL0kXwrmnDyJaUBwjB8LhWrDjXd9gIJPCcGohDj6fyguiFEMV9zhiHsXyWfmsBDho1odHpl2oL2NBwTQTfv48G0Nu/t7OOjuotc9RPf4CKIiIWsJGkkdiZTGkljWjrMqOurkcTxssLMG2uP9zDYv4NCN5V4f/9c2ouUWvTT+47ylDOVgBGlV34BB0SmINNTirheQOls29n/I/ecaPKOb/ZH4w7OVka8C2wZsj+xBA72sB3WcYX2zirqoYNAbYH/vAFcuLuPC/CIW5xbRaXbQarQhhIBSyj9LLvwhBC0lR8Q1gZ1BFBU0VLRxfCcytEcFR0A5DpI2sQZSsAAcyZA4YqinRrHt7DVBCCjoBwtmH3XGZpap2B1LnpfoKcwlpMtxscKfdi++ozbo+XGAJ6MYIAZidCiAMeX8n698atexLABJ0KnGcJjh+/4OhoMUG1ubePVuFVcWr+DXu7/iwc0HuLx0Ec16w2QJwp16HbqHHctHm88k24jrWu6MFBDZGMBtGINQsrbZBZPJOoTwmgHCpYS+qqttWh8KH8k4JxhTDQSHHrecKKKvlJ0Mv3iiSEE8j8fVA/5WaxHzF2gktsnv4NB964SrChxM46d9UEeQMgFA6Kd9bKZDdHs9bO1sI0sVLp+/gu6wj0GWQVuXWopMeFaQsBtXRE0KhIL8CrS2ML1LAX1PmbQuOqox+6ojg6DyJGM+SSsYoWCdA0p+gJx5EjmIC5uHC71wHOG24wJFppOrgRzZci5ckO/UcRw+FoXNFyInzhEBDA4i7CaS0ohmqVRBpxoDNYCARJqmECBUZYJEJL4K6BBWARE4ArHYChU7kiJCCcdyejyK+LEOQJDmvIpKrFRRGgSOS6kKi/+n/PJfPNFl7iBuFvX/X4g1OGJdmFQ/RMd+c+jQW08RRi94XPoYqF9etVMAQglkrFBJqmjX2pjqTKPdmkCr2Ua1UvUVR0Tld+J4Q8Ln8jl2UiTs6DgCJ65DBMc6jkeM0HqQyz6f5K8EWX8lW+cybeAyulaxulhUAI9PtV9418PAUR+/PbkivAbalmqjBlFmhswhiIVNECt6W22eNEshWaIiK1icW8C9a/fxYPkBbi3fwtK5RTTrTQOqO9n9KC0jLrxnfEjLmgxPcXfeUlAg9IR2VDGitZj8qM+lkjbqH9ksHAWGMSpGY11QZHnibpjo1LOXTrO9ULaYo72uPgcNA47K1BSQf+HL327zFCqbQnjQiwAkQtjWaw3WCpWkhmathQvzF/Db/V/x061fcH3pGuan5yFJehxARH3BzNpzI8jKvlIEQvhCVNx44rUYxhZP/YOmyG0U5C59c2ryZ8zxj8DsZV015SqZJ5M4Io6Jjw9Imxxf2KCJYyVQNuwatwnCQAv7VsoQMA2wFglbernWQOXW9lhqEKQ7pRYd1ZmCYImF+XO4trCMn27+jLvX7uDq0lVMdyaRkDS+X2VWXSWYeBKGO4gkMe/v2wVNaVrr0NegtYbWGkqZLu6TLYPXULc3KAyayyG7YF8NLDFrIcYtkUArKFSdZAzGtVSNRr90JksSDjAF0SoWBlzRjLwXD0QWtzmKaV9IiTkHtwKuAUQEnSNPrxYQVIFWDGIFKEJVVLA0u4jfHvwDv9z4Gbev3cGFufNIODF8fZ2BhRmto7WCSBITqIvA3GENIAv3KyxTyLTt5//kafl5SfwY10GO2ce+18vAzqXFIBoRRcjLm+UtgFfTcv1rORTu1MkLZ44lYlAnmJCwII70QVwiWBXR10mzbYUMG8PoLXMkRE2+/Y2jXWL3g3+AKk1RkRXMTM1gaWoBd67dwb3rd3D14lXMdKZQlzUgA7RSBrHTtqNKCAwHfRx2u+gPByAhkCQStXodrWobQkgr4OAOowgRfuQKCeNdcWE+SACIGIb3Gb0myRVOTa0yAnMiaLEQE3EhvfNqG1TW6l3mLgpRfe63RlOcWFYt/okJ6qRP9zXn29lABFYmzNa2G5eiDMHP2xGhxdptAuGuy+fcphrHmUbWU6jV67g4dwkPrz/Az7d/wf3r93F+5jyaSROcGYJtxil8gz4B1WoVh70uPnz5iM3tTcgkQaPRwPzcPC7NJ2g0mpBaeB/upq0Ii8eELk9EaqpcoH5w7jFSgR4Sq5ImiNQoghIIAts3SpEMjUvn1EIgkCtWFMVPyPvq+OBHr6fo0r04og7klJwoswh5tO0nDIJQQUdPO6TMN/7bOEBYHi0horF5LWfP1A1WJ7B3ha29c8aoiRoatSbmp+Zx++Jd/HrzN9y+eBsX5y5gotYBZQRWRsU75RRCVJAgQaqGGA56+Lr7HS/ev8CHDx8w0elgZnIKJDQWZmbRQM0qeCa2KUX76qwF8gySGAEH3jJoHQW7wlwvglIbwTw3Sd65OanYYLYpNxauKNOh8yZ+3DSskhiAKB/d5t7bpXcUSalZijQ7U+zKoQCkTeFYaSjFMMU5gpTCJgMCQlCoy1O+3Ml58b3AdOJY/cNsLGE3lpASeqiRDVJ02h1cXLiE5cvX8dOdB3hw5wEW5xchSSJNMxgxNYLmzGcMUkocHg2w39vD2/dv8d+//wurb9/g0oWLuLh4AVNTU+hnA7ShvcATrPybgkbKmZHzpQD9FoU6bJUO0FQIsAPT25X4uawcPAIoiOghWVQqXkw+IxkkLL4eOfleMN6LKYdKnRNCIBckuXRNmyhcsAxENduaJaQTbiNfuSMgVxc3oIvLCnRwX1GbNVsrw1arTWizGatcwWR9EssXl/HLnZ9x/8Y93Lx0DY1aE5ISs+mU8mVkKc1G0Ew4OD7Ah/UPePnmFZ6+fI6371Zx3O8hUwoXr1zGcb8LpafhRjlpBDFq9msQyhmefeUmhBVkSjwSGCOABdZQUuy2CZmAjfN9YUjnRAi8Vn0JSlcmtxYjUUH+tdBly77I5lnDgOG9ueoY2c5bSRLVShWNagOVpII0TXF83EXKCtouAPucmTzrh/xMH+VrGQEfMMwdVweQthbASmM4SDHZ6GBmeg53rtzGb/d+w8PbD3Fx7gKaSROSTaVPZcpnEtWKhJSE434PB8MdrH5YxaPnj/D01VN82/2O7rCLnaMdTOxPYHt/G/tHh5iZHKCRCFSTMOmMhIQQEkLKkYEVvjFUO4SPIvWW6OdwMVLerSY+qrSTqPwCunblyGSHmCBE4kxqBLHikolvZE84FRW+/Vw8CopePg9mQ4xkEU3y0LYFq4JmpYWZyTlMTEyg2+1iC5s47nehhz0orSGkrdhp7QM79uif5egjaPmw231+6IOAhMAgHUL3FdoTHVxbuob7N+7j13u/4s7yHcw2J9BIalAayLIUmdJgpSATAVGtAaxxPOzh8+ZnrHxYwb+e/Quv3r7C971vOM562OnuoXmwie/7WziwMq6VZhUM68PZVvdEAiZpKfkaWhg2gJd88/CWiApXTvGFfIHPUzhDb2BULSIRxQAR3SunN4Ocn+YiDlsW4eeGSOQX3x0+z3IRQTnME58EIElCZwpZqtFqTePC7AUszi3i4uIlzM/PY3d3G1+/bWDj+xd8WF/D3tG+uVkV1dcdhq/DJvMlV1gFNCGsIhqgB8YfN2QDjck6rl1cxs+3f8K96w9wcfY8pltTqMrE5NXKdFYlQoASCYZCL+tj0D/Gm49v8fT9Czx78xTvvr7H1sE2VKIhWxIDHmJrfxvrm+tYXVtFvVpHcuk66vUWmIFe1sfWwQ7WN75gY+srDnuHGKoUChokTZDqZi+YeCnq14CCp7pQQO+4jBMYTirlc/24XZXKFMROH4eGkYQPYCFyurcu2/DTT9mcfqGNKRYMCEVQfaA12cKdq3fx4NZ93LhyC0tLi9jc3MCnz5/w7NVTHOzt4ujwyKhjQkNUpW9xdeInJNzMJZvykYTWGlII48uZkQ3N5K2JiQkszS7h1tUb+OXeL7i3fB8LMwtoVZtQKkOmFZRWhrApBWS1giEP0R0cYetgGy/WXuP//eP/wZu1VXzc+Iij/hEq9Qpqoo7hcIDNw0182FjDs7fPUG/XcW5pAbNyDikrdPtdfN39ildrL/Du6zvsdHcwUAPT/FIxhShtsyb2ilcyhHkF0ok/cFxSDTR9asK7ABYREYIKKf2fqAV5ny8o2lw6VyCKy8DCjEk0EXWmMFFtYfHcOdy4dB0Pb9zDr7d/w6WlS5ifmcO51jTm2zNAprC5vQEwG3Xs3qEt4VNEBRAQWoe5RdEmIE1QmQFOpEhQr1Rx/twS7izfxa3l27h68QoW5hbQqDZMLUABqeUISJJ2uqdGf9DDpy/reLv+Hq/ev8bK+xV8/f4V3cERUjFEUk0gpECWaWQ6w7f9Tbxef4V6p4bJmSkcHh8jTVPsHO3j5dpLrHxawfruOo7SI2RQXjlE28qScI08EZHFL3ykrF6UAUxGEHrKEwbctAuyjFKPMY9pvz4N2aMIs/eFDWGINvHvO/ozNEOlGXSqMT01hQdX7uHBnV/wz/v/wJ2rd9Cut9FstFCTCWZaU9Ba4Tg9QrVWxfOVlzjsHSJTOkwyJQkhCFAcRBRhMABJElppZIMMJATqsobZyTncunoT//XzP3H3+l0szi+h2WgCGSMdDqCgoJlRlRKCzITOjBX2DvfxYvUl/vXsd7xYfYHPW5/RHR4BVYKkiknpmIHEpLuHvUO8XX8LhQwpa5ybeYXe8QD7x/tYWV/FyucVbB5tY5j2YXpP2dPUDDgm8ohsgZDJOWZoUSmUzLgYFk4HhyHtlIiMlDGTIpI+szuPC+JHp9Qn8opj/i/C9+sTNKCV5b1rJNoY7iSpAULg8rlreHjrV/x8+xfcuHITi+eWIJFAigS1Sg1oE64OBzjqHyLLNI6OjnHQPcDRsIu+cnONNZglSCXWR5oTK+3/oAGREeq1KuYmZnFl4TJuXL6J+zd+wtXzVzHdnkWj0sSA+ximKQQxKhYhFFKiOzjGbm8f776u4cX7Z3iy8gc+bKxh63gbSitUm3V7zxHQJIHjQRfp4BipTpEKRqc9geN+D0fDHr5vfcO3nQ0Msr5pKhGRO2Uyh8dZM1LGAigDXGVWGtbpOrFWgFJGgIpFeTWQKAZ5IiGFkye5n1gYys/Xy/+XAnPQTr+SIEVI+wqJBuZm57A4t4if7v6Cn+/9guUry+i0JiCFBCtGmmYQli3bbnZw8/JNSJGANaPerOHt57dY+/wRgzS1VkADifAsICenlqrUNGGQxOTEFO7cuINf7v6MB3ce4NLSRUy2p5CggixV4MzBcgIyqRirKzU297/jxeoLPHn9GM9XXmB94xOOB8cQiam9kR8sycismkeSmDw+Y42j/iE+fP2AaqWOLMsw1CmO+8emiJTjC3AO1zDAUxTnxAIVjNw09VFGkGOOxBSykcAvDIFmV4Shs9WEy8evcD7YtI2RQiTGTJNAplIkooaFqQU8uP4QD28+wL2b97A4v4S6rBmhBq2hMgWdGOCn02xjorWMVr0FpRSSxNC1djZ3caAOkGrDi2OpA+IJQ+xgxUhkggpJzE7N4c71O/jtwa+4cfUmls4toiEaUKmGzlJAa/sMTMw01CmyYR+buxt4tvoIv7/4HW8+reLL9jdwwpBVsjV/A+1q23gjhNX514xUZ0j7Coe9nucDGpduEEAj+kyIZySx120IZWyH7WitwcoOmkA5apvka/txlYkD3UoUZE8popHTKaMeKL/sxS3jBbFhUj1mgWyoUUWC2c4cFicXcf/6A/x291fcvHQDk61p1JOGEVAaKpN+6QzIbEGHCJITTDSmsHz+BogEBoMUGTM+fFnDt+1NdPvH0ML01nvgVzG00piZ6ODS4hXcvXUHD24+wPVL1zE/eQ41VAwDPnMjhU3gmFSq0IKxtbWF9a1PePz6Dzx58xhvv65iv78PnRgtfzNtTfuTqcGeoqbsdBUk9nRn2nfxeG6ArVjqnDyhq/cKk9loy4QWZOoCmnyNxKN/DsSx1i+JS7d5gTQeqQYKS4FCFBhyVJ6ns3ACI8TS1eDJ9t8nooJhpqD6GUStifnpBdy4eAsPbj7Eb3f/gQszS5hodCAgzOADFfSMtDJBlSSCFBK1ahOXzl9Bc7KDlLUp+AmJg6NjdAc9j30YyNeqbWhgsjWFe7fu4dcHv+L+jfu4en4Z1aQKoYUp6TpWMJNJZhIzS+3b7jc8evEH/vXyv/F89Rk+fF+HlgAqAobsYxfdWVHbzaMpFGkMv4FyxSpBwYLGtRFyJl1TILlaHEBqu8Ba5xp3y3sDy4o3iKVJdcTALUI9jII66mmGINeUx2ymW0kyO1hrRoIKqtUGFqYXcefaXfy8/AA3Lt7E+dnz6DQ6SGTFwJ6a/eJzdJeO/U5ColFrYoYIyxeW0RsOMcgy7HePQN8S7B/vYJANTP4uBCbaE5icm8Tt5Tu4f+M+7ly9g4XZJbRrbVNDzyJSpp2yqllj+3AHe0d7eLX2Go9ePcabj6vYPtxGL+1BigpkUjHHKR6qGYs4+wOkwWQJY9Iilk6hhXKMTmtFdK6oQvFCx5O2os7kMon7BCdSCpATHHQMIe0kVYlHgr/yhlB4fprno9kLSoSddac00kGKdqOBifYUrp27jN9u/oR/3v8vXD53CROtCZOm2eZVxW7yhS0GWQkXEJBBQWoCqQT1pIbF+QuoNupgMLr9HkhIvP2cor8zgM40lEgxOz+Nu9fu4h/3f8PPd3/Cjcs3MFWfMFF2Zg6+0sqPXK3UazgeZPi6tYFX71/hj+f/xuNXT/Fl9zOOBscQVWlOrYBJOaNJqUX5BkTz/3zXlbCUNM2F/sGoHRwRrqvhh0K7En0u9StMZAedsAFGLy6iWeUGG/CZMADhmumiDSDsf123q1HbTDDZnMS1pSu4e/U27ly5iRuXljHZnEStUge0RqZSy85hP19PuPclYYclKLOptCkaTdY7aDYbODg8wO7+PlSW4bh3hOHxEFpnqFQquLh4Gfdu3sOd67dxeeESzk2eQ6KFL7Jou/gkAQWN/rCP3YNdvPv4Dk9ePsab9ytY//YZO71dcKIhK8JufB2pq1t/HU1gMZ1C2kPUXpEl6t4hbaR62HYNQ0fDKL1RcCrvOshL+35Pyim/xv0CZyKFsi1PewXqiBPAp1I7KfDybbHFaeGZkw+zCJSg0Wjhwrkl/Hr/V/xy62dcWbqEmfYEKknd7HwpAZ0aiNgWRohkEFmAmXBCyAwhNB0CJM0INSYszi7it3u/QEqJ3YNdqNRMP2u1Wrh34y4e3nmI5cvXMdWeQWLFHrMsNURM1kgSiUotwUHvCN83N7H26QMePfsDfzz7Nz59/Yhu79jW8iVcCYUzuwGEyMHreVp8oVTNDGWje68vVDC1xblBweTLQP5gO+vVVgFZ57UC/QbIvRkBgLIDoMnP/hNM0NF8OoE8y0dHAWGuqZIZ2jZTJJ7nJiGEgJlMZ0q8rWYT061pXLlwBQ9v/oQH1x9iaeYCOs0pE+BBAZkRaAQxlP1fOuwhTTMkVEEiEwiRQMjEqHcCyHSGJKmgIhLMTcyg0+xADzXWv3wBUhMwTrQ7uHf1AW5dvosL8xfRqrYgRAKlB1Bq6KeaMoAha+z3D/Bx4wOev3uKF2sv8PLdSxwc7WGYDUCSIBNpmUmWfydc1dTB4OTlKJjJz/Ajz7bKz181LeMiR/EWUUOJ+2NUwjTM7FijGWA2gpP6lQZetyN+mTSSMnU8OmOrHhWqgBzR9kXcymW5d8SuWGlybmJDnarKKi4uXsCd5Tv45davuH75Os5NL6JVawXJFDs4UQiJTKcYcor97i4+fPyAb9++Y3Z6DhcWL2CiM4l2cwIVKaGZoDJl6VnGRTRrDZw/t4Rf7/6MhZl5VIREs9HE5QuXMD81j0ZShWQBzrTnFSSJwSaOB8fYPzjA2/X3+P3JH3j6+gnW1tdw2N2H0gpJknitfs/ScssoAvcsZkedRS+xtMLqx9FyOH2MaG5AHHDw6ASUYi2AQH9iNkuB+MEo7FzzGskEYfvppAWQNGtISiAoQafWwpXFK/jng//CveV7uHL+KmY7c5Bahg1gp9BTQhimKbrDLr5tf8PjV0/wemUF165cQ0opLtAl1OtN1CpV6MxAyUoZSyQrAkImmJ2exU+37+H6pauQRKhVa2g1mphsT6CKigkyM7YUbAJLQCYC3b0uPn/7gpV3q3j07AmevnqCrf0t9Pt9kKV9GUaSBmttcncvRM1hFDxFOgwI3/Omnkfbu8CIZhAgkp9xUb6O8vGoI5r5RIj+hxtDztLD5yRVHRXL0CqM3/dIVgYk1QoWz83j8tJFPLj+EHev3sPlxSuYbEygShUbfHGYkm3GluOod4S3n9/i9YfXePzmCVZWV7CfHqBHPXSHx2gkTcjZBBKAlDJqGDExSEVWMNuZxVRjwku9JzJBlazrYA1t5deICYN0iMNeF2tfPuLJyjM8efUY7z9/xPfdLfSzHoJSBnt5WJ3r+dK5ARojDCrH/6IxWuo8qsDmv3T+4LnNwhjP14yD9SSu1PxFBdaIgetMfcRtF7A4uxGeyjKNSr2Kyxev4Lf7v+GXu7/i5qWbmJuYR03WwRpGNcv7E4PXK5Fh73gPz9+9wL+e/QtPVp7gw6f32BnsYvN4E6nKcG5yEe2JNhpJHRWRAIoMU0cTtDKYerveNkqbJAJXnhmKDcAEApJKHWBG7+AQm/tbeP3+Df73o/8PL1ZfYP37Zxx0jyAqDJFYNpUgkyaKsGoUTS+hqIDDVERU8moreVXyEOTl4F4gav8KRBCvjHKCTL3bBEnwJfl5ciP4bVmnrmPVBGpnoH/5jSDMDDuYqhVpRiJrmJns4NLiJdy6dhcPb/+Eq+eXMdeZR7vS9pUjDe0rlRCE/e4eDnYOsPJxBS/evcDLDy/xdfcLdocHUHuMVA4w2ZnAxXOXIOsCi1OLODd5DpLIBJ1kJmgSATKpRuRWgwQqlZkRrJYrONQp+ukQX7a+YuXDG7xYfYbX79/g08Y6jnpHyLIhKon0833ZponaCsvl+HuRWEdcYskDbOzl+XxnL8dK7M6yBuyfHM2KqTAMgrzrKSPtMPPZXQCdhe0TiRWLWBWECSKRkCSg+hn6gyGmJzq4fukG7t18gN/u/gMPrv2Ehc48arJmRaqtQpm0E0wS82bf9r/h5bsXePzqMZ6uPMHatzUcq2OIpkAfA3zb3cTrTyto1To47B/ifzz4L0xMTqJOVSSJBJQ2xSPWSK1rcSLNrK1qhwAgBYg0BirFXncfK59W8b/++F94vvoCn76uYfdgB0IKVKsVkGQvvWoC1QjtY1tmt3GQJ5/khmmHB6x1JLnPgZQddgoFRhP7HqZgdaP2x6LQvm/54/9gDJBPB0JhyT2PqkxQSQTOTc3h9vJt/HzjAW5duIUr85fRkDUklFism6FYAZKQ6QzpcIhhNsD690948voRnqw8wfuN9/i+/x1Uk5BVw8cfDAbY2P6KZ8lTsFCYnZnBRHsCs605TLemLeDCtmcgs80g0lqAcDKSisQgTbFzsI0PG+tYeb+CpytP8eHzGnYOdjBMe2ZTSWmukwLp3Xf8RiJOZAkbgJXhI4onLeRmzMQn28eCNgWknDBETryocBDHzEogGj8xpLwzm0f+XnxRoIUG2rVzFZIEBEmkwxQqHWCmM42Z2Rncu3EXP9/9CT/dfIgLM+fRQN3r2WhmaGXgVpLmtGztbGL92xc8e/UMT18/wer6WxwODqEEG419Aw2gIhL00wE+ffsICYF2rQ0MgLtX7qJ+qY56rW6bOwFohUgBzreUCyJUkir2DvawuvYOj189wdNXz/Dxyyds7+9CsUJSSWwub65XuVbyaOqnJ8twpGRiOXu6ZHRs7u+sC747ErXg0XZ64tMS9uinRQtAEfGDtdMBEnZuMPsODaFtVF/SDMIRvZpIApospSvxu1GSwERjEtcv3sS9qw/w4OoD3Lx0E51KCyJJDAhiS5iuLUzrDP30CF931vHi3TM8ffcEzz++xpetr1CCfbOEhgnEQMBADdE96CLLFCqJNDTyqsDkzATmxByqog6BBJnIgm/2/hLQpNFLe9g+2Mbrtdf494s/sLr2GhubX9BPexAVi2ASoLy4I4dO33jyNBd78hD1HEYYSaxTHDdzIFKyjLQUPH8OxTmFhqNgKo+IJoxSRIkjTx3LW4CcWwo1ZNYM6eYBiahLNxqqpF152Hp/KQzGn6UpCIRmtYF2u40bV27hH/f/C/eXH+DS3EV0ah0kIjHUM63BmTYQsRTopT0c7O3j695nPF19hn89/99Y+fQGu0e7GGYpRFX6UW2sNVgSFAEkTTjdVz183FyHhka1miBJElxfuoErC9fQbnSsNr8GKduOLSsQicDu0Ra+bH7Gq9WXeP7qKVbevsbWzhYynQVehLAoI7PFYKgMFSn1824XxDqFxJHzzqmDjFPgohPUFTiahhqPui23ESdWAx3VyJcydPTm4HzW4ObSkAYJCVKMQTpAQhW0Wy2cn17CrSs38ev9X3Dr0i3MT82hntTAiqEyhUwrCw4BSSLRG6b4ureJlU/v8OTNC/z75RNs7H5Dr9dz0SUSQZ5cqbWtoBEhqZv+/W9b39A7PEINNVRQBYbA9MQMGs0mEi0BMhmKqdVoaEnYO9rH85UXePTsEV6svMCHj2vop30wKdOkYke7sVbB3dIYvs0YkgSP9HCHxlg+VSeBRt6LS7ZEbtIs5cfFUSQhkZRuWi68iTbNGZrzeatrodTOFkjbkacUyHLlJuodXFu8itvLd3Hn2h1cWbyC2clZ1GTdkhgYOrM5s5AYZhmO9QAbO9/wcm0Fj988wdvP7/FlbxPd/iE0lJmzY7EBihoeCQRNAkICihSyQYrDwRE+b66j9rqGmqyj0+lgmA5xbmIOnXobioz12esdYG97Hy/fvcKj10/w/O0rfN3aQHd4aApMkkxM4ogwFKl52IndbFNdUbr+NFY+J8ezKGZap/RZkO+psEUfYiPwWpRGo2LjLyKFkIJiBsOwY6BNCVIQg5Xjs8UdtKZ5koUJxCSZLpkszUCQqCcNzHRmcO/affzP3/4nbl69hYWZBbRrLSSoGBJIqqFUZkx6JUE/62P7YBvvv7zHv1/8gd9f/o71zY847B9AI4OQAtINYrKavY6UorX2GwMSEE0JNWRs7H9H96hnqoIViWE6RHX5IdrtNgRJZJnC1uE2Xn9Ywe8v/8C/Xz7C27VVHHR3wNLM5CHhBKRVRJUnP6cPUY+DF5lmKkZpI4s8TnaviAmebSZiQVnBdlEDlBtFFzMDEkYEtcYdJDGAoc0sXbO3lVef9K1i2ujlQWsIO1CpVW9hYXYBNy/dxO2rt3H76m2cn1vCRL1jYF5lS6VkFfkZUEpj+2ATaxsf8PLdS7z5uIK1L++w29tBqgaGwydMsUN7aFV7Whw8T94NZAK4CnR7x+j1Blj9+g71VgOykqBT69hZfBK9dICVL2/wZPUJXqw9x4dvH/D98DuUGtiF1hBCWt1ei8M5XQSBKO1zDCrb1BkNBOQxU3xyU8tL9BDd990AS52b78xeGMuttUDgb/pm31gshfJqLklpauciWGsByOaXghiKhY02TZAopJmExcqgbBUmJEpgtjmNhzcf4rc7v+L+jQe4eO4C2rUOJCRUZvw+a2WKKFWJgR6gPxji87dP+Nez/8ajlUd4/+Uddrs7yHiAJDGdStr1LkQJMwvOiUzYuqgpZwsCV02D6PbxLp6uPsUwTVGhKrb6u4AQ6KkBXrx5iUfPH+PD5zXs9XagKAUnplvI4xLxyHlii33FA4k4GgIV9cGfoY2eOT9uPiaREI+3AuxUXTS8mqsrOhVFJ8ug/gQFIihHRQan8eqpx9o2b7CTkTG1fCGt3x8qVKtNTLQ6uDh/AfevP8Avd37G1cXLmO7MokIJdMqGWmWRN2nkKnDQO8TWwRbefn2Pp2+e4uX7V/i6+xXdwSEoARL7Ok1BBZxyEjWBiKC1YdlKKQ0RKQE40Tjo7+Ngfx8ahFZnAtvDXbAg9NI+3rxfxYu159jd28Zg2IOi1Jt+1kaOn/znuMWPMP9xYlguzYQ4gTATmm0Dc+f0xR8J3wgQNhD2LG+KWv7j1n8qtoZxIBAG9WrKcRe1EakNVSfnV7QGMg3BhNnONG5duYWfbv2M+8t3cPn8ZUy1pk0fHRthZbAbjCxsQ0aGz1tf8fzNCzx6/Rirn99hY+87euoYXIHF1625c/37Oqh7MIXau6HRm62srB/UrCErRuEDAtg73sOrD6/wZXcDSjCG2RDbezvY7+8h1QNoYTB9EAzIY8WXg1yvcYVF5ZE8sBNh8sxjGyrz6l565CXFOY0nsTPyc4I571aixY+vOTmpwp/zSdHmEK6B1PLYCIaLnwiBc9PncP/mA/xy/1fcvHILF+YvQLBRvspShTRVEEJCCgOmZFrhoH+I91/W8K+Xv9tK2yfsHm0DVYAT0+PvhitzjogSxqhyoUWNYYQdHE5OgqATDa00dnu7GH4eQnyVUJZgqnSGVKXmM4ShkLM28jMgnQNPRrplcZLOIeNsIza4kNdRbm/luRYUBK0DmGCriZY8QxoxZzpe3VwQSDlGKkcnPox2ISmN/IqlMAlhqnxgRjZUkCQw3Z7C/Mw8bi/fx72bD3H9wg3MtudQpRqGUIDVuCM7GAFSoqf7+LL1FWsbn/Bk9Slerb3A5+1P6KVdsLTSLcJmG0RgZPbGUDaPdlSAkoOer9amRqcTgxscp11TdOKAbXCkhqZi2rvjInjq1niuTojq+UysqlFrECl8xu7ZWmTfAu4ssSfaxkIoVhVN6KDvENdo3PBKLhkfr6OeIwNx00jO6qwANEENMoCA6fNzuHX9Lu7deoA71+/hytI1tCttUCYN7p5p40fJsGJRIRwddLGy9gaPXj7G47eP8f7Te+x19zCkFCIhQFoGrYNHf4CvEEbaktfYIzJ8PVbacA0cwulb3ayABQPMKldWjRW5RrD4P0GkOMmnl2aPwravgXybfdkIXqP2Zm7EjZcVdlStEKPagsmIsXKn3uvsWr65Uw1hMoRDbUuQWpr0UEuQEkhQRU02UE0aEKiBOIGwIgpCCAhJOBocYe/7Jt5/+4hn75/j8ZvHeL9hxA/6WR+oIDeWJtfT/oPS4zEVOmDuZE5HjGzaTh0qQjeODq1Lijc4zfz/zV+CfM9HrLVMloUkLAff8RIDFExW+YRsl1KAqkYsAKKhhi6P8GGFDqmnkUqF1+7r9o6xtb2D7d1dHPV6GGYK1cSZJwlihUqtAlQIx8c9vHz/An+8fIQ/Xj/C87fPcZjuIKUBONHG5xMXBh3RmU1pjp5mD4mwtGwTyJqtLyJxaFvLRTyWiazIs6/xF2Ok0t63v7eqPpJBEuc8uZt0SgwzzpcYQrAPPEkYBDO05pdYAI4jRiLfTlw2JCIeyWJK1aYC1R10jdbN93W8//werXoLizOLmGpNwSqyG82crI+Pm+t4tvoMT1Yf482n1/i2v4EBeiCpQYkxVTa9CONRxghSnC5fTyPzgvO1cQ6zBJiiky7K3780Fz9bg8yPLHiwVoVUMKe8biliwvYQ2EYTB0Y50McpwArYqeVR/Jrk+sdH7BmXRrJOvZpdGEmM7qCL9c3PqK5WkFQSHBwe4B8P/4Fau45WpQ6qJNjd3cLa1zU8evMYv7/6N168f4Htwx0MMQBLDSQIM3Vcccnr2qhCFWWMT6Vx1IVROJZLCZmU41aQDhF37iCcXO/5IZ9fGlA6N0yhwzc3cJICqheGTRiRj9BfaoNWVzuReTxgNAZwzZac7wyOhwOzNrtLsykPC8uhS7MB+r0u1gjI0gxZmmF2bgbTs9PIGpMQicSX3a94svoUT14/wav3L/Hp6wdkQoUCjxvCAA6U53hmb5kTKNjkoGYeAzFc9oR9X521ohHzVoTom/CDQxv+M18UU71zLH/2ukf+Xw6eFpHwlygsPo0bGsXIMVo4Z+YoGqvq+v5cy7IpmvT7fXz++hWtWhvnz50HmDDZmkC1XsOrdy/x7+f/xpv1N9g92EWqU6Pz7KJTN5cYQehstMhJ5elzHCjSqJx68RSKaEN5YmyM9Ua9kIjFsnLV0Pg6//NfRUSBYgTSAXcOFIvm5/hAcHxfAPvTX+gzRukwQsc05XBSBQEkJYbpAL3DY6xRgunJKQyGA3QmJlCpVbH64Q0ev3qEz9tfcdQ/8KVV00yBfJ85RZrCbgPqMybTkf5Amfn1rVRhvHdEaYgWvyC3HTN083vrbJL3p7oELidkF1kCJHi0hC8sgcdH7IabgdyMktEPS/zFkYbmFJosr90OLQ5tXcIrcVOsRwvlqUaCDC+ehcJ+fxcfNt6jp3qot5uQVYlvmxv4sruBw8EhMqRwimZCWPFnH7TxaPfMKWxlykGABZ7dWKiWCiSLWPSKIfT4hQxTzwrnksUZGrvGbJIw4Ci/YeLv+VTMzUYyaZmdOGj6rkmEuUwi8m0ulRcnQMEngppRYOKGHcOKMjvBYpIEqgqkOsXnb1+wubMFSgRkYiRXu4NjKGQ2KJFgVp4OPcqm4R+mqlMJModSpI5O+V0KhNuSYdf/GUdfbi1Gh2mFThyKLpyJfli/MfEHJz9XLCfc6Lpe8oEZ/KRRgvAjTQGD4CnWODw+CEoiQoCkVS4R2lettCOjijAG1ZnvEN2i4HdLvnS5VlHp4KpoVOtpW5/Gff9PTjY9q6vw+sxlYFBoE/DPV1KYGEoRA8gMACmWLmJCCJ+1WOFkybUHWPIn1bFj2BR62Igam99j324OaWoJDnUkIX1zo2cohy5KP/qNvXXOe0QnqhAH6xTNzKGSsht5pkzgy3GBrFdUVStXPvnz8xRPsiS54ZmxGwsC4hFYVSxKsY/+4WdjUm5iWG4D5AAeolzbkPdxbgFdosFBmtzQx6NJIBbCZReE+BqKH4nlR7Ky7VtHbphEaG704E9cJeXR5nWKSYwca+OFaLloFUTuSPDoJvnBxfyr1sC8hx53izn+AYcqVxSqh4JQmJFBvkzOBQvo7jEpG9bIlCcZBNYrR3m5uwgZLouiS3SCPZoj4qKDZpU1ZeVVs1xYxsUqSRGL5wDnujHtThjpjBGYBp8+5OpvSeJOfw0RjUT9OnYJzH65uZjaREOReZRuEm0AKp8cGiZQkPf78WmkeFq4V7BS9qJphB5NNtNycwi4AJs66Xi2biLn/9xwgxiOzqV6YSx8MX4hPr1oxCNDq/jUwRd/yQoQn74fxKjP51zQF5pDmOK6gMjjGB4L0Ja7ESXzlOczJMV0logCAdHL+ZIHE/wwbrs3nX/nOKfmcM1ueKN12CM4/Eg6V1hwPYLyFSuEIQgMufwZKFT/gWg+nvf7N72hp76hsEbsp5sAgqNX+QUP0HHsJsIOIEcIGRP6EkZ2lZuV6/19zIcUcYxuySWMnD49UV6HOHwP+R46FKa6F+BbLi6ijtU0/no9/q/ncvy3bCY+JQB1VkwTIJ3qGhmmNNl2caYSFDG69ySHfDvOnV9zG1FKO1IuaniEE0CimHocTHMkBWjnDSHHo6fI5DkXUNj8UeRfXohzwZzz+47NzHyyhnG5ueYRM63p9OWlonUnHbFxT1DooPEegXNxWD4jEJFdJNsIYtbPzUliABJhiIwTMNHmj5XSJNPQgSRqccnNrfVDJH0WEGYG5crKhVyVRH4wtLl6VeiCLbn5P3lomCnHVzyTePVfOf1nnOg97mUnux72vj1XlYxmO5ajuhRCYTYpA/uZgSE7EH4MD3shqSRXbfJ/hFHK8NunQCUSoRU8N4qXx3TA5IZR5Qc8E9EP8OXGFIE05zYS/Q1W/EeKPOPwgB9NDzmn1j4mXqTI9VKxHiHyG4cDbVQzQ1kKnI6kJZIiBJnrHxMlKUKsQmV36/h7zOfVTPmLpkI2Pw69Y87zoEK6X3bMzmYBTgRiQCee3OIQ7b8t2CyBgkfiABpXHSTPEfR6QXaGgCM7aR3rOcSEkHEmzBPQqFzBasQBFh9sXDgZFTYolLxGF4DzWQWPTaHOThf7O4O/Igp30onnkud7Jj9yVpTWjZbN6TzZSiAjAu/glUtsEBiaB4VhDNr/hrTPZwCh/zFAKCPZGI/w5gSRD6hGTTmfOQYg364Y3owYfw8nb0zr1IlReEzJPsXsj6J75aLa+Q2Tp+K59eWcSmtI7ZijTlk3fNppB/kF0tHcJ0YCr0QVSrrOB8Za9VYXwaNR5Ee8RRIxnMvK/E3p08wkn83/u4AmhwOMKb+O89F/lsI9vp7/g3z1sW6BkZvSHsHrOhrXO6bF1KbAYYYAcVhXaKcVrL3kveNEiDjnd/xx10IkKMrdoxghN0fSf0/gP/H1IxY7rmP86ILQX3AdP/KZJ23A0cX/0evxg4ENK1i7ySEcGE2F4p8XihRSWqlT898wRtYF8g5vVwFlKqgOlUXDRQGEkyuNJ9xcNBy57PQXe+5Pe3AjLOe/GD+cxbqcndIe2QQ66zVY2N5qBoKj2UFR32cQ63dBoFZImNBMamjXO2jWW5CVBEjMYAhWDClgtWhd+iFyA6Q9Xm9n2IQc2PIFcw+HStGysvsSbhSqx54pHgJ+5gedq1yXwdI/4JqoJH5FlNaW3gvFzRjjrEKsIZCviYwUcwqfBwBCG18vmCGFkW8nBWg2Sm1VUUU1qaIqKxAkPUCXAIAUAs1aGzOTs5icmEK1WkOSVJBxhkxrL3Ge07NzebJtQowjd1+riuRNUTwhRUXDHNxLEThXqGtx+VnKd+xQwSry6OIxnX4umcceTzphl5S7+NFdkcsi6OTm8bARSrFIP9bDJ2aWrEsgSFlDrVZHs9pArVJDUklAiYGNExPUEZr1BmYmZzDZnkSr1kJV1qGzHsCZKfREjQpcBB84zBTwD9fOsPPVRM67BHJTO3V+b/kJgkx+smcRreWC1Kr/HhxSrXMmNK4yjlb8fwwPKI3dzuJGdFQbsfMjctiHOzYUKXmM+RKQoVE18hMqwltY2L5HJtSSKjrNDlqNNhr1JmrVOhKqGCTQNXg0Gk3Mzczj3PQ8ZjuzaDfayLophnpgm0GNDFsQiiJveuJBAay1z0ndaHiRM2fRHnZyqFxYjsjfk45p2yUSKpxPEQ0dXhTG1BW18sMv0V922iVHl8dspuhaKShdhMUWYcZxWRtXnP04AimzGyYpPC/QkW01awgt0Gw2MTc9h/mZc5jqTKPdMPJ8WsNsAECgWW+CagIL0wuYm5zDVKuD/rCLfr9r0w/lNXBd17Bgs0DxjYuI2+9uWJSZ7DH6WTGeL9ykDj7ppMUcusjcjtHGDU5ZRwLLYxDJs3F5UTbMofgKURB9zKmxuY2rBaK+zXL8QUd3zHm36ywoWyqdAKEiJTr1Fs5Nz2F+eg5TnQm0ak0kJMFaI1GsIdgMUaxSBbMTM7h95RYOe7vo9Q5xsLcDBaOJx0JDJCZV1NpoCBHChGqTV8qcshXx2SLtMsIncbkvH5tWOc5gJLScm80TuxoOJAqKmC7xBtAlQFfMinGWSRT6CMcGlCekm6GaWnB5URuXk+ohe8RzgTUxhLBCHFkG0kClUsVkfRJL80u4dnkZS/OLaNVbqMjETiTThhTKTBAsUE0qmJ+cw93l2zjs7WH96ydsfN0A2AxOIgEkkCCyRtbWfWOWrTNJMZ+f9elTxjXlah1+N+fM/Fkw1mhMbRG91rkuNw6jVCKAK+driUZxptgSEUUY/Mmq6oJPONUFWXnQqNvwz4alF/DIqYkIYaatgzFMFSQLtOpNzE+fw8XFi1i+eBXnzy2h02xBCgGdZkYY28OgDAiW6NQ7uLRwCQfdPax/XcfxUQ9bx9vYPTZTtpQyLWDQ1vyzkyrnggkXgcUrzuBgozb03GLqH6NlwXXMxkUn+6wkFeIAHmvFfaQwDqUMrGMaWai8rk/RxZX7d3B5/XFkE7jnyk5Wnj0HU9kZC4KBdqONS4uXcOPSDdy8dgMXly5gdnIaFZl4QQzNGokgYaVfzBFpN1q4fP4yUh5ia38XmoCnq8+w1z1EOkgBNv3nFVGFFHkB0hGGOSMnWlQsEJ0McFAI7fmMi++saNS9xJFaVuxvyxpGi6mkHhMFjPh4nY8ZyvL3XH8D56VcmYtuIM+dyDPwo1iCzTPXSkNxhkynkBWJaqWGmakZ3Ll5B7/c+Rl3bt7G0sICJptGI1mrzC6NQCIoibTpBapJDbV6E+fnLuLetbvQSiNLNVSqsX20i+7xEVKdGXFHzbbUT1EjCY/y9zlGCfVYH1iioZXv3D4hVcv16PveuDJNfozKzVBhAS3dSpeVpUs8gi74Ii64H6ZRU8Io5w5QjFsIcqMW/WU6oUqrVQ/YWckJEtS5hs5EG7OTc7hycRn3lu/hwY2HuLJ4GbPtOTSSBqDdDGNjBRI3ONlrDyGB0AITzUlcv3gd9VoTzXobs9Nz+LDxCZ821rB9sI2D7iF6vWMogm8WyZ28SGtIIBZc0JGJjcAiyBJwKL+JSoWXT4BgOZ6UG/PN46keIx6JRuYcU45ggdwbuYCsLCfImX7SJ2earlwecw30qKaPswJEhEQmkCRRlTVMtDqYak3g/MISrl26huXL13Fn+TZuXLqFmfY0qlQHlHBzy+0ny6g5NC6MENCsNbC0sITOxASSWgWtiTZmPs2i3Wziy+YXbG5vYv9oFxlnUEpZ3YCohs2hr06AztBFQxHIU6BDOaUvDkpdMWs0nlaGHB+vBLh1lkHE3cfF11K+P8G+Jv++cbpKuW4mD2flolCNkV1YGNILW5L31DsalZ1mOyJXQiBJqqgldTSqDczPzGFxdgFXL17GzSs3sXzpGi4uXsT89AKqqEByYsfgmvyGyAyQTOJmz9hEChaoURVUF7g0fwnNWgMzUzNYnF3A9+3v2NrZxMHxHga6j2GalpizPJefcg+x/AQQj2dhclxyzq9OxCngfE9UrKLFxW/roLIxAtEW/s5xoS1QsoijeYvl6xq9/8kbIGR0ws8HdKpeub4HIpBIrPmuolGro1VtYn5yDvMzczg3u4AL80s4NzOPdrODKhIL1rGfbhd3CVGm8ksSp3TCjjLPWGHIQ+x197G7v4Pdwz1s7WzjsLePXtbDcDj08qPh9qLUMIfGlXfZ+o4eGjMjzw5noBNh+1FVkXFc8bKNSCX5I420VNEpMNCY+gSdwmJy3b4UZgwLIfIKJ2wMuJQmFU+ogkatiVa1iZmJacxNzaHTbKPVaKFVadi6nwBU3NZvZxoSgZDkN0AsqSZ8r5mJDxQp9NMB+ukAx70uDo+P0BscI9WpAR7GrByfGWEViOdg+ebR6LQxlZ6dkU9i5pGBHT+E8lI+M+AiCWVEIChvAcoBSzr1811c4g5LaE/PB6omOBRIIFFNqqglNbRrLXRaHdQrVSQisfWCslI8B7UXSFCaaR51AewLMlY/zUfkmo0MaaaNvKoZk8qjD4VPuFsefdgEcSpYxHxGcPasGP6ZyCg8xj0Uc5XTPk2cTnQhdQpHwXUEBRhbCgnJEgkJJJRYBJR8p1aRmR02AQC2G6CUWePSDW2Pn7bq21Z00LyBMgWfnK4tly/yCRuAuGxk9Rmh99KNN4YbzifsEh7zGVSyqQufeaZtyXQqM4ih4zhyhJ5OFp7Of6Lw8DBxIIAqzh9K8n2HlLO6/z/NV9nHrQ69yQAAAABJRU5ErkJggg==";

/* ============================== SEED DATA ============================== */
function uid(prefix) { return prefix + "_" + Math.random().toString(36).slice(2, 9); }

function seedClinics() {
  const names = [
    ["Al Noor Medical Center", "Saudi Arabia", "Riyadh", "Multi-specialty"],
    ["Emirates Smile Dental", "United Arab Emirates", "Dubai", "Dental"],
    ["Nile Family Clinic", "Egypt", "Cairo", "General Practice"],
    ["Amman Skin & Laser", "Jordan", "Amman", "Dermatology"],
    ["Doha Kids Health", "Qatar", "Doha", "Pediatrics"],
    ["Gulf Physio Hub", "Kuwait", "Kuwait City", "Physiotherapy"],
    ["Manama Vision Institute", "Bahrain", "Manama", "Ophthalmology"],
    ["Muscat Heart Center", "Oman", "Muscat", "Cardiology"],
    ["Beirut Ortho Care", "Lebanon", "Beirut", "Orthopedics"],
    ["Casablanca Aesthetics", "Morocco", "Casablanca", "Aesthetics"],
    ["Jeddah Family Practice", "Saudi Arabia", "Jeddah", "General Practice"],
    ["Abu Dhabi Dental Studio", "United Arab Emirates", "Abu Dhabi", "Dental"],
  ];
  const softwares = ["Spreadsheets", "Legacy on-prem system", "None", "Competitor A", "Competitor B", "Paper records"];
  const pains = [
    "Manual appointment booking causing double bookings",
    "No centralized patient records across branches",
    "Billing errors and delayed insurance claims",
    "Limited reporting for multi-branch performance",
    "Staff spending hours on manual reminders",
    "Difficulty tracking doctor schedules",
  ];
  return names.map(([clinicName, country, city, specialty], i) => ({
    id: uid("cl"),
    clinicName, country, city, specialty,
    numDoctors: 3 + ((i * 7) % 22),
    numBranches: 1 + (i % 4),
    contactPerson: ["Dr. Layla Haddad", "Omar Khalil", "Dr. Yousef Mansour", "Nadia Farouk", "Dr. Hana Saeed", "Karim Aziz"][i % 6],
    position: ["Owner", "Clinic Manager", "Operations Director", "Practice Manager"][i % 4],
    email: `contact${i + 1}@${clinicName.split(" ")[0].toLowerCase()}.com`,
    mobile: `+9715${(10000000 + i * 137).toString().slice(0, 8)}`,
    whatsapp: `+9715${(10000000 + i * 211).toString().slice(0, 8)}`,
    website: `www.${clinicName.split(" ")[0].toLowerCase()}clinic.com`,
    currentSoftware: softwares[i % softwares.length],
    painPoints: pains[i % pains.length],
    leadScore: 35 + ((i * 13) % 65),
    status: STAGES[i % (STAGES.length - 1)],
    assignedSalesperson: SALESPEOPLE[i % SALESPEOPLE.length],
    notes: "Initial contact made via LinkedIn outreach campaign.",
  }));
}

function seedPartners() {
  const rows = [
    ["MedTech Distributors LLC", "United Arab Emirates", "Distributor"],
    ["HealthLink Consulting", "Saudi Arabia", "Consultant"],
    ["Cairo Digital Solutions", "Egypt", "Reseller"],
    ["Gulf Referral Network", "Qatar", "Referral Partner"],
    ["Amman Tech Partners", "Jordan", "Technology Partner"],
    ["Levant Health Advisors", "Lebanon", "Consultant"],
  ];
  return rows.map(([companyName, country, category], i) => ({
    id: uid("pt"),
    companyName, country, category,
    contactPerson: ["Rania Boutros", "Faisal Al-Rashid", "Tarek Nassar", "Dana Qureshi", "Bilal Odeh", "Salim Haddad"][i],
    email: `partner${i + 1}@${companyName.split(" ")[0].toLowerCase()}.com`,
    mobile: `+9715${(20000000 + i * 331).toString().slice(0, 8)}`,
    website: `www.${companyName.split(" ")[0].toLowerCase()}.com`,
    status: PARTNER_STATUS[i % PARTNER_STATUS.length],
    notes: "Referral agreement in place, 15% commission on closed deals.",
  }));
}

function seedOpportunities(clinics) {
  return clinics.slice(0, 10).map((cl, i) => {
    const stage = STAGES[i % (STAGES.length - 1)];
    const d = new Date();
    d.setDate(d.getDate() + ((i * 11) % 60) - 5);
    return {
      id: uid("op"),
      clinicId: cl.id,
      expectedPlan: PLANS[i % PLANS.length],
      monthlyRevenue: 400 + ((i * 173) % 2600),
      probability: [10, 25, 40, 55, 65, 75, 85, 95][i % 8],
      stage,
      expectedClosingDate: d.toISOString().slice(0, 10),
      notes: "Awaiting response from decision maker after last demo.",
    };
  });
}

function seedActivities(clinics) {
  const arr = [];
  clinics.forEach((cl, i) => {
    const d = new Date();
    d.setDate(d.getDate() - ((i * 3) % 14));
    const nf = new Date();
    nf.setDate(nf.getDate() + (((i * 5) % 10) - 3));
    arr.push({
      id: uid("ac"),
      type: ACTIVITY_TYPES[i % ACTIVITY_TYPES.length],
      relatedId: cl.id,
      relatedType: "clinic",
      relatedName: cl.clinicName,
      activityDate: d.toISOString().slice(0, 10),
      nextFollowup: nf.toISOString().slice(0, 10),
      status: i % 3 === 0 ? "Completed" : (nf < new Date() ? "Overdue" : "Pending"),
      notes: "Discussed pricing tiers and onboarding timeline.",
    });
  });
  return arr;
}

/* ============================== SUPABASE CLIENT ============================== */
/* Reads connection details from Vite env vars (set in .env — see README.md). */
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabaseConfigured = !!(SUPABASE_URL && SUPABASE_ANON_KEY);
const supabase = supabaseConfigured ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

/* ============================== SEED LOOKUP ============================== */
/* Each table's seed function, used only to pre-fill a brand-new empty database. */
function seedFor(table, clinics) {
  if (table === "clinics") return seedClinics();
  if (table === "partners") return seedPartners();
  if (table === "opportunities") return seedOpportunities(clinics);
  if (table === "activities") return seedActivities(clinics);
  return [];
}

/* ============================== SUPABASE FIELD MAPPERS ============================== */
/* Postgres columns are snake_case; the UI works in camelCase. These convert both ways. */
const MAPPERS = {
  clinics: {
    fromDb: (r) => ({
      id: r.id, clinicName: r.clinic_name, country: r.country, city: r.city, specialty: r.specialty,
      numDoctors: r.num_doctors, numBranches: r.num_branches, contactPerson: r.contact_person,
      position: r.position, email: r.email, mobile: r.mobile, whatsapp: r.whatsapp, website: r.website,
      currentSoftware: r.current_software, painPoints: r.pain_points, leadScore: r.lead_score,
      status: r.status, assignedSalesperson: r.assigned_salesperson, notes: r.notes,
    }),
    toDb: (c) => ({
      clinic_name: c.clinicName, country: c.country, city: c.city, specialty: c.specialty,
      num_doctors: Number(c.numDoctors) || 0, num_branches: Number(c.numBranches) || 0,
      contact_person: c.contactPerson, position: c.position, email: c.email, mobile: c.mobile,
      whatsapp: c.whatsapp, website: c.website, current_software: c.currentSoftware,
      pain_points: c.painPoints, lead_score: Number(c.leadScore) || 0, status: c.status,
      assigned_salesperson: c.assignedSalesperson, notes: c.notes,
    }),
  },
  partners: {
    fromDb: (r) => ({
      id: r.id, companyName: r.company_name, country: r.country, category: r.category,
      contactPerson: r.contact_person, email: r.email, mobile: r.mobile, website: r.website,
      status: r.status, notes: r.notes,
    }),
    toDb: (p) => ({
      company_name: p.companyName, country: p.country, category: p.category,
      contact_person: p.contactPerson, email: p.email, mobile: p.mobile, website: p.website,
      status: p.status, notes: p.notes,
    }),
  },
  opportunities: {
    fromDb: (r) => ({
      id: r.id, clinicId: r.clinic_id, expectedPlan: r.expected_plan, monthlyRevenue: r.monthly_revenue,
      probability: r.probability, stage: r.stage, expectedClosingDate: r.expected_closing_date, notes: r.notes,
    }),
    toDb: (o) => ({
      clinic_id: o.clinicId || null, expected_plan: o.expectedPlan, monthly_revenue: Number(o.monthlyRevenue) || 0,
      probability: Number(o.probability) || 0, stage: o.stage, expected_closing_date: o.expectedClosingDate || null,
      notes: o.notes,
    }),
  },
  activities: {
    fromDb: (r) => ({
      id: r.id, type: r.type, relatedId: r.related_id, relatedType: r.related_type, relatedName: r.related_name,
      activityDate: r.activity_date, nextFollowup: r.next_followup, status: r.status, notes: r.notes,
    }),
    toDb: (a) => ({
      type: a.type, related_id: a.relatedId || null, related_type: a.relatedType, related_name: a.relatedName,
      activity_date: a.activityDate || null, next_followup: a.nextFollowup || null, status: a.status, notes: a.notes,
    }),
  },
};

/* ============================== SUPABASE TABLE HOOK ============================== */
/* Fetches a table, keeps it live-synced across everyone using the app via Supabase
   Realtime, and exposes insert/update/delete helpers that write straight to Postgres.
   If a table comes back empty — including because you deleted everything on
   purpose — it stays empty. Seeding only ever happens manually, via
   supabase-seed.sql, never automatically. */
function useSupabaseTable(table, clinicsForSeed, enabled = true) {
  const { fromDb, toDb } = MAPPERS[table];
  const [rows, setRows] = useState([]);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(null);

  const fetchAll = useCallback(async () => {
    if (!supabase) { setError("Supabase is not configured — set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY."); setReady(true); return; }
    const { data, error } = await supabase.from(table).select("*").order("created_at", { ascending: false });
    if (error) { setError(error.message); setReady(true); return; }
    setError(null);
    setRows((data || []).map(fromDb));
    setReady(true);
  }, [table]);

  useEffect(() => {
    if (!enabled) { setReady(false); return; }
    fetchAll();
    if (!supabase) return;
    const channel = supabase
      .channel(`realtime-${table}`)
      .on("postgres_changes", { event: "*", schema: "public", table }, () => fetchAll())
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [fetchAll, enabled]);

  const insertRow = useCallback(async (rec) => {
    if (!supabase) return;
    const { error } = await supabase.from(table).insert(toDb(rec));
    if (error) setError(error.message); else fetchAll();
  }, [table, fetchAll]);

  const updateRow = useCallback(async (rec) => {
    if (!supabase) return;
    const { error } = await supabase.from(table).update(toDb(rec)).eq("id", rec.id);
    if (error) setError(error.message); else fetchAll();
  }, [table, fetchAll]);

  const deleteRow = useCallback(async (id) => {
    if (!supabase) return;
    const { error } = await supabase.from(table).delete().eq("id", id);
    if (error) setError(error.message); else fetchAll();
  }, [table, fetchAll]);

  return { rows, ready, error, insertRow, updateRow, deleteRow };
}

function SetupNotice({ messages }) {
  return (
    <div className="w-full h-screen flex items-center justify-center px-4" style={{ backgroundColor: C.bg }}>
      <div className="max-w-md w-full rounded-2xl border bg-white p-6" style={{ borderColor: C.border }}>
        <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: C.greenTint }}>
          <Stethoscope size={20} style={{ color: C.green }} />
        </div>
        <h2 className="text-lg font-bold mb-2" style={{ color: C.navy, fontFamily: "'Space Grotesk', sans-serif" }}>
          Couldn't connect to Supabase
        </h2>
        <p className="text-sm mb-3" style={{ color: C.slate }}>
          Make sure you've set <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> in your <code>.env</code> file
          (or in your host's environment variables) and run <code>supabase-schema.sql</code> in your Supabase project's SQL editor.
          See README.md for full steps.
        </p>
        {messages.filter(Boolean).length > 0 && (
          <div className="text-xs rounded-lg p-3 font-mono" style={{ backgroundColor: C.bg, color: C.red }}>
            {messages.filter(Boolean).join(" · ")}
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================== LOGIN SCREEN ============================== */
function LoginScreen({ logoUrl }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [resetSent, setResetSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setSubmitting(false);
    if (error) setError(error.message === "Invalid login credentials" ? "Incorrect email or password." : error.message);
  };

  const handleForgotPassword = async () => {
    if (!email.trim()) { setError("Enter your email above first, then click \u201cForgot password\u201d."); return; }
    setError(null);
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim());
    if (error) setError(error.message); else setResetSent(true);
  };

  return (
    <div className="w-full h-screen flex items-center justify-center px-4" style={{ backgroundColor: C.bg }}>
      <div className="max-w-sm w-full">
        <div className="flex flex-col items-center mb-6">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 overflow-hidden mb-3" style={{ backgroundColor: logoUrl ? "transparent" : C.green }}>
            {logoUrl ? <img src={logoUrl} alt="SmartManager logo" className="w-full h-full object-contain" /> : <Stethoscope size={26} color="#fff" />}
          </div>
          <div className="text-lg font-semibold" style={{ color: C.navy, fontFamily: "'Space Grotesk', sans-serif" }}>SmartManager Sales CRM</div>
          <div className="text-xs mt-1" style={{ color: C.slateLight }}>Staff sign-in</div>
        </div>

        <form onSubmit={handleSubmit} className="rounded-2xl border bg-white p-6" style={{ borderColor: C.border }}>
          <div className="flex flex-col gap-4">
            <Field label="Work email">
              <TextInput type="email" required autoFocus value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@smartmanagerclinic.com" />
            </Field>
            <Field label="Password">
              <div className="relative">
                <TextInput type={showPassword ? "text" : "password"} required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="pr-10" />
                <button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: C.slateLight }}>
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </Field>

            {error && (
              <div className="flex items-start gap-2 text-xs rounded-lg px-3 py-2" style={{ backgroundColor: "#FBEAEA", color: C.red }}>
                <AlertCircle size={14} className="shrink-0 mt-0.5" /> {error}
              </div>
            )}
            {resetSent && (
              <div className="text-xs rounded-lg px-3 py-2" style={{ backgroundColor: C.greenTint, color: C.greenDeep }}>
                Password reset email sent — check your inbox.
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white disabled:opacity-60"
              style={{ backgroundColor: C.green }}
            >
              <Lock size={15} />
              {submitting ? "Signing in…" : "Sign in"}
            </button>

            <button type="button" onClick={handleForgotPassword} className="text-xs font-medium text-center" style={{ color: C.slate }}>
              Forgot password?
            </button>
          </div>
        </form>

        <p className="text-xs text-center mt-4" style={{ color: C.slateLight }}>
          Access is limited to SmartManager staff accounts. Contact your admin if you need one created.
        </p>
      </div>
    </div>
  );
}

/* ============================== SMALL UI PRIMITIVES ============================== */
function Pill({ children, color, bg }) {
  return (
    <span
      className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap"
      style={{ color: color || C.navy, backgroundColor: bg || C.greenTint }}
    >
      {children}
    </span>
  );
}

function StageBadge({ stage }) {
  const color = STAGE_COLORS[stage] || C.slate;
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap"
      style={{ color, backgroundColor: color + "1A" }}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }} />
      {stage}
    </span>
  );
}

function ScoreBar({ score }) {
  const color = score >= 70 ? C.green : score >= 40 ? C.amber : C.red;
  return (
    <div className="flex items-center gap-2 min-w-[90px]">
      <div className="w-14 h-1.5 rounded-full bg-slate-100 overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${score}%`, backgroundColor: color }} />
      </div>
      <span className="text-xs font-mono font-semibold" style={{ color }}>{score}</span>
    </div>
  );
}

function IconButton({ onClick, title, children, danger }) {
  return (
    <button
      onClick={onClick}
      title={title}
      className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
      style={{ color: danger ? C.red : C.slate }}
    >
      {children}
    </button>
  );
}

function Btn({ children, onClick, variant = "primary", icon: Icon, className = "", type = "button" }) {
  const base = "inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all";
  const styles = {
    primary: { backgroundColor: C.green, color: "#fff" },
    dark: { backgroundColor: C.navy, color: "#fff" },
    ghost: { backgroundColor: "transparent", color: C.navy, border: `1px solid ${C.border}` },
  };
  return (
    <button type={type} onClick={onClick} className={base + " " + className + " hover:opacity-90 active:scale-[0.98]"} style={styles[variant]}>
      {Icon && <Icon size={16} />}
      {children}
    </button>
  );
}

/* Signature decorative pulse line — a heartbeat/EKG motif tying to the healthcare theme */
function PulseLine({ color = C.green, opacity = 1 }) {
  return (
    <svg viewBox="0 0 220 40" className="w-full h-8" preserveAspectRatio="none" style={{ opacity }}>
      <polyline
        points="0,20 40,20 52,20 60,6 68,34 76,20 90,20 100,20 108,12 116,28 124,20 220,20"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ============================== FIELD (form input) ============================== */
function Field({ label, children, span }) {
  return (
    <label className={"flex flex-col gap-1.5 " + (span ? "col-span-2" : "")}>
      <span className="text-xs font-semibold" style={{ color: C.slate }}>{label}</span>
      {children}
    </label>
  );
}

const inputCls = "w-full px-3 py-2.5 rounded-lg border text-sm outline-none transition-colors focus:ring-2";
function inputStyle(focusColor) {
  return { borderColor: C.border, "--tw-ring-color": focusColor || C.green };
}

function TextInput(props) {
  return <input {...props} className={inputCls + " " + (props.className || "")} style={{ borderColor: C.border }} />;
}
function TextArea(props) {
  return <textarea {...props} className={inputCls + " " + (props.className || "")} style={{ borderColor: C.border, minHeight: 80 }} />;
}
function Select({ options, ...props }) {
  return (
    <select {...props} className={inputCls + " bg-white " + (props.className || "")} style={{ borderColor: C.border }}>
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}

/* ============================== MODAL ============================== */
function Modal({ title, onClose, children, wide }) {
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto py-8 px-4" style={{ backgroundColor: "rgba(8,29,53,0.55)" }} onClick={onClose}>
      <div
        className={"bg-white rounded-2xl shadow-2xl w-full " + (wide ? "max-w-3xl" : "max-w-lg") + " my-auto"}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: C.border }}>
          <h3 className="text-lg font-semibold" style={{ color: C.navy, fontFamily: "'Space Grotesk', sans-serif" }}>{title}</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100" style={{ color: C.slate }}><X size={18} /></button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

function ConfirmDelete({ label, onConfirm, onCancel }) {
  return (
    <Modal title="Delete record" onClose={onCancel}>
      <p className="text-sm mb-6" style={{ color: C.slate }}>
        This will permanently remove <span className="font-semibold" style={{ color: C.navy }}>{label}</span>. This can't be undone.
      </p>
      <div className="flex justify-end gap-3">
        <Btn variant="ghost" onClick={onCancel}>Cancel</Btn>
        <button onClick={onConfirm} className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white" style={{ backgroundColor: C.red }}>Delete</button>
      </div>
    </Modal>
  );
}

/* ============================== GLOBAL COMMAND SEARCH (Ctrl/Cmd+K) ============================== */
const TYPE_META = {
  clinic: { label: "Clinic", icon: Building2, view: "clinics" },
  partner: { label: "Partner", icon: Handshake, view: "partners" },
  opportunity: { label: "Opportunity", icon: Target, view: "opportunities" },
  activity: { label: "Activity", icon: ActivityIcon, view: "activities" },
};

function CommandSearch({ open, onClose, clinics, partners, opportunities, activities, setView }) {
  const [q, setQ] = useState("");
  const [highlight, setHighlight] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) { setQ(""); setHighlight(0); setTimeout(() => inputRef.current?.focus(), 30); }
  }, [open]);

  const clinicById = useMemo(() => Object.fromEntries(clinics.map((c) => [c.id, c])), [clinics]);

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    const items = [
      ...clinics.map((c) => ({ type: "clinic", id: c.id, title: c.clinicName, subtitle: `${c.city}, ${c.country} · ${c.status}` })),
      ...partners.map((p) => ({ type: "partner", id: p.id, title: p.companyName, subtitle: `${p.category} · ${p.status}` })),
      ...opportunities.map((o) => ({ type: "opportunity", id: o.id, title: clinicById[o.clinicId]?.clinicName || "Opportunity", subtitle: `${o.expectedPlan} · ${o.stage} · $${Number(o.monthlyRevenue).toLocaleString()}/mo` })),
      ...activities.map((a) => ({ type: "activity", id: a.id, title: a.relatedName, subtitle: `${a.type} · ${a.status} · due ${a.nextFollowup}` })),
    ];
    if (!query) return items.slice(0, 8);
    return items.filter((i) => (i.title + " " + i.subtitle).toLowerCase().includes(query)).slice(0, 20);
  }, [q, clinics, partners, opportunities, activities, clinicById]);

  useEffect(() => { setHighlight(0); }, [q]);

  const choose = useCallback((item) => {
    if (!item) return;
    setView(TYPE_META[item.type].view);
    onClose();
  }, [setView, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-24 px-4" style={{ backgroundColor: "rgba(8,29,53,0.55)" }} onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 px-4 py-3 border-b" style={{ borderColor: C.border }}>
          <Search size={18} style={{ color: C.slateLight }} />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") { e.preventDefault(); setHighlight((h) => Math.min(h + 1, results.length - 1)); }
              else if (e.key === "ArrowUp") { e.preventDefault(); setHighlight((h) => Math.max(h - 1, 0)); }
              else if (e.key === "Enter") { e.preventDefault(); choose(results[highlight]); }
              else if (e.key === "Escape") { onClose(); }
            }}
            placeholder="Search clinics, partners, opportunities, activities…"
            className="flex-1 outline-none text-sm"
          />
          <kbd className="text-[10px] px-1.5 py-0.5 rounded border font-mono" style={{ borderColor: C.border, color: C.slateLight }}>Esc</kbd>
        </div>
        <div className="max-h-96 overflow-y-auto py-2">
          {results.length === 0 && <div className="px-4 py-8 text-center text-sm" style={{ color: C.slateLight }}>No matches.</div>}
          {results.map((item, i) => {
            const meta = TYPE_META[item.type];
            const Icon = meta.icon;
            const active = i === highlight;
            return (
              <button
                key={meta.label + item.id}
                onClick={() => choose(item)}
                onMouseEnter={() => setHighlight(i)}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-left"
                style={{ backgroundColor: active ? C.greenTint : "transparent" }}
              >
                <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: active ? "#fff" : C.bg }}>
                  <Icon size={14} style={{ color: C.green }} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold truncate" style={{ color: C.navy }}>{item.title}</div>
                  <div className="text-xs truncate" style={{ color: C.slateLight }}>{item.subtitle}</div>
                </div>
                <Pill>{meta.label}</Pill>
                {active && <CornerDownLeft size={13} style={{ color: C.slateLight }} />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ============================== EXPORT HELPERS ============================== */
function toCSV(rows, columns) {
  const header = columns.map((c) => `"${c.label.replace(/"/g, '""')}"`).join(",");
  const lines = rows.map((r) =>
    columns.map((c) => {
      const v = c.get ? c.get(r) : r[c.key];
      return `"${String(v ?? "").replace(/"/g, '""')}"`;
    }).join(",")
  );
  return [header, ...lines].join("\n");
}

function downloadFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function ExportBar({ rows, columns, filename, title }) {
  const [printing, setPrinting] = useState(false);
  const printRef = useRef(null);

  useEffect(() => {
    if (printing) {
      const t = setTimeout(() => {
        window.print();
        setPrinting(false);
      }, 80);
      return () => clearTimeout(t);
    }
  }, [printing]);

  return (
    <>
      <div className="flex items-center gap-2">
        <button
          onClick={() => downloadFile(`${filename}.csv`, toCSV(rows, columns), "text/csv;charset=utf-8;")}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border hover:bg-slate-50"
          style={{ borderColor: C.border, color: C.navy }}
          title="Export to Excel (CSV)"
        >
          <FileSpreadsheet size={14} style={{ color: C.green }} /> Excel
        </button>
        <button
          onClick={() => setPrinting(true)}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border hover:bg-slate-50"
          style={{ borderColor: C.border, color: C.navy }}
          title="Export to PDF"
        >
          <FileText size={14} style={{ color: C.navy }} /> PDF
        </button>
      </div>
      {printing && (
        <div className="fixed inset-0 z-[999] bg-white p-8 overflow-auto" id="sm-print-area">
          <h1 className="text-xl font-bold mb-1" style={{ color: C.navy }}>{title}</h1>
          <p className="text-xs mb-4" style={{ color: C.slate }}>SmartManager Sales CRM · Exported {new Date().toLocaleDateString()}</p>
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr>{columns.map((c) => <th key={c.key} className="text-left border-b-2 py-2 pr-3" style={{ borderColor: C.navy, color: C.navy }}>{c.label}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i}>{columns.map((c) => <td key={c.key} className="border-b py-1.5 pr-3" style={{ borderColor: C.border }}>{String((c.get ? c.get(r) : r[c.key]) ?? "")}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

/* ============================== SEARCH + FILTER BAR ============================== */
function TableToolbar({ search, setSearch, filters, exportNode, placeholder }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
      <div className="flex items-center gap-3 flex-1 min-w-[220px]">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: C.slateLight }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={placeholder || "Search..."}
            className="w-full pl-9 pr-3 py-2.5 rounded-lg border text-sm outline-none focus:ring-2"
            style={{ borderColor: C.border }}
          />
        </div>
        {filters}
      </div>
      {exportNode}
    </div>
  );
}

function FilterSelect({ value, onChange, options, allLabel }) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none pl-3 pr-8 py-2.5 rounded-lg border text-sm outline-none bg-white cursor-pointer"
        style={{ borderColor: C.border, color: C.navy }}
      >
        <option value="">{allLabel}</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: C.slateLight }} />
    </div>
  );
}

/* ============================== SIDEBAR / TOPBAR ============================== */
const NAV = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "clinics", label: "Clinics", icon: Building2 },
  { id: "partners", label: "Partners", icon: Handshake },
  { id: "opportunities", label: "Opportunities", icon: Target },
  { id: "activities", label: "Activities", icon: ActivityIcon },
  { id: "reports", label: "Reports", icon: BarChart3 },
];

function Sidebar({ view, setView, collapsed, setCollapsed, logoUrl, onLogoChange, badges = {} }) {
  const logoFileRef = useRef(null);
  return (
    <div
      className="h-full flex flex-col shrink-0 transition-all duration-200"
      style={{ backgroundColor: C.navyDeep, width: collapsed ? 76 : 240 }}
    >
      <div className="flex items-center gap-3 px-5 py-6">
        <button
          onClick={() => logoFileRef.current?.click()}
          title={logoUrl ? "Click to replace logo" : "Click to upload your logo"}
          className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 overflow-hidden"
          style={{ backgroundColor: logoUrl ? "transparent" : C.green }}
        >
          {logoUrl ? <img src={logoUrl} alt="SmartManager logo" className="w-full h-full object-contain" /> : <Stethoscope size={19} color="#fff" />}
        </button>
        <input
          ref={logoFileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => onLogoChange?.(reader.result);
            reader.readAsDataURL(file);
            e.target.value = "";
          }}
        />
        {!collapsed && (
          <div className="leading-tight">
            <div className="text-white font-semibold text-[15px]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>SmartManager</div>
            <div className="text-[11px] tracking-wide" style={{ color: "#8FB6C9" }}>SALES CRM</div>
          </div>
        )}
      </div>
      <nav className="flex-1 px-3 mt-2 space-y-1">
        {NAV.map((n) => {
          const active = view === n.id;
          const Icon = n.icon;
          const badgeCount = badges[n.id];
          return (
            <button
              key={n.id}
              onClick={() => setView(n.id)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors relative"
              style={{
                backgroundColor: active ? "rgba(30,138,110,0.18)" : "transparent",
                color: active ? "#fff" : "#9FB3C4",
              }}
            >
              {active && <span className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-full" style={{ backgroundColor: C.green }} />}
              <Icon size={18} style={{ color: active ? C.green : "#9FB3C4" }} />
              {!collapsed && <span className="flex-1 text-left">{n.label}</span>}
              {!!badgeCount && (
                <span
                  className={"flex items-center justify-center text-[10px] font-bold rounded-full text-white " + (collapsed ? "absolute -top-0.5 -right-0.5 w-4 h-4" : "min-w-[18px] h-[18px] px-1")}
                  style={{ backgroundColor: C.red }}
                  title={`${badgeCount} overdue follow-up${badgeCount === 1 ? "" : "s"}`}
                >
                  {badgeCount > 99 ? "99+" : badgeCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="mx-3 mb-5 flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-medium"
        style={{ color: "#8FB6C9", backgroundColor: "rgba(255,255,255,0.05)" }}
      >
        <ChevronRight size={14} style={{ transform: collapsed ? "none" : "rotate(180deg)", transition: "transform 0.2s" }} />
        {!collapsed && "Collapse"}
      </button>
    </div>
  );
}

/* ============================== DASHBOARD ============================== */
function StatCard({ label, value, icon: Icon, accent, sub }) {
  return (
    <div className="rounded-2xl p-5 bg-white border relative overflow-hidden" style={{ borderColor: C.border }}>
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wide" style={{ color: C.slate }}>{label}</div>
          <div className="text-3xl font-bold mt-2" style={{ color: C.navy, fontFamily: "'Space Grotesk', sans-serif" }}>{value}</div>
          {sub && <div className="text-xs mt-1" style={{ color: C.slateLight }}>{sub}</div>}
        </div>
        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: accent + "1A" }}>
          <Icon size={19} style={{ color: accent }} />
        </div>
      </div>
      <div className="mt-3 -mb-1 -mx-1">
        <PulseLine color={accent} opacity={0.5} />
      </div>
    </div>
  );
}

function Dashboard({ clinics, partners, opportunities, activities, setView }) {
  const totalLeads = clinics.length;
  const activeOpps = opportunities.filter((o) => o.stage !== "Customer" && o.stage !== "Lost").length;
  const customers = clinics.filter((c) => c.status === "Customer").length;
  const totalPartners = partners.length;
  const forecast = opportunities
    .filter((o) => o.stage !== "Lost")
    .reduce((sum, o) => sum + (Number(o.monthlyRevenue) || 0) * (Number(o.probability) || 0) / 100, 0);
  const today = new Date();
  const in7 = new Date(); in7.setDate(today.getDate() + 7);
  const upcoming = activities
    .filter((a) => a.status !== "Completed" && new Date(a.nextFollowup) <= in7)
    .sort((a, b) => new Date(a.nextFollowup) - new Date(b.nextFollowup));

  const clinicById = useMemo(() => Object.fromEntries(clinics.map((c) => [c.id, c])), [clinics]);

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Leads" value={totalLeads} icon={Building2} accent={C.navySoft} sub={`${clinics.filter(c=>c.status==='New Lead').length} new this period`} />
        <StatCard label="Active Opportunities" value={activeOpps} icon={Target} accent={C.amber} sub="In pipeline" />
        <StatCard label="Customers" value={customers} icon={Check} accent={C.green} sub="Converted clinics" />
        <StatCard label="Partners" value={totalPartners} icon={Handshake} accent={C.teal} sub={`${partners.filter(p=>p.status==='Active').length} active`} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-2xl p-6 bg-white border" style={{ borderColor: C.border }}>
          <div className="flex items-center justify-between mb-1">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide" style={{ color: C.slate }}>Monthly Revenue Forecast</div>
              <div className="text-4xl font-bold mt-2" style={{ color: C.navy, fontFamily: "'Space Grotesk', sans-serif" }}>
                ${forecast.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </div>
              <div className="text-xs mt-1" style={{ color: C.slateLight }}>Weighted by stage probability across {opportunities.filter(o=>o.stage!=='Lost').length} open opportunities</div>
            </div>
            <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: C.greenTint }}>
              <TrendingUp size={20} style={{ color: C.green }} />
            </div>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-3">
            {STAGES.filter(s => s !== "Lost").slice(0, 6).map((s) => {
              const count = opportunities.filter((o) => o.stage === s).length;
              return (
                <div key={s} className="rounded-xl px-3 py-2.5" style={{ backgroundColor: C.bg }}>
                  <div className="text-[11px] font-medium truncate" style={{ color: C.slate }}>{s}</div>
                  <div className="text-lg font-bold" style={{ color: STAGE_COLORS[s] }}>{count}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl p-6 bg-white border" style={{ borderColor: C.border }}>
          <div className="flex items-center justify-between mb-4">
            <div className="text-xs font-semibold uppercase tracking-wide" style={{ color: C.slate }}>Upcoming Follow-ups</div>
            <Clock size={16} style={{ color: C.slateLight }} />
          </div>
          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {upcoming.length === 0 && <div className="text-sm" style={{ color: C.slateLight }}>Nothing due in the next 7 days.</div>}
            {upcoming.slice(0, 8).map((a) => (
              <div key={a.id} className="flex items-start gap-3 pb-3 border-b last:border-0" style={{ borderColor: C.border }}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5" style={{ backgroundColor: C.greenTint }}>
                  {a.type === "Call" && <Phone size={14} style={{ color: C.green }} />}
                  {a.type === "Email" && <Mail size={14} style={{ color: C.green }} />}
                  {a.type === "WhatsApp" && <MessageCircle size={14} style={{ color: C.green }} />}
                  {a.type === "Meeting" && <Users size={14} style={{ color: C.green }} />}
                  {a.type === "Demo" && <ActivityIcon size={14} style={{ color: C.green }} />}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold truncate" style={{ color: C.navy }}>{a.relatedName}</div>
                  <div className="text-xs" style={{ color: C.slate }}>{a.type} · due {a.nextFollowup}</div>
                </div>
              </div>
            ))}
          </div>
          <button onClick={() => setView("activities")} className="mt-3 text-xs font-semibold flex items-center gap-1" style={{ color: C.green }}>
            View all activities <ChevronRight size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================== CLINIC FORM ============================== */
function emptyClinic() {
  return {
    id: "", clinicName: "", country: COUNTRIES[0], city: "", specialty: SPECIALTIES[0],
    numDoctors: 1, numBranches: 1, contactPerson: "", position: "", email: "", mobile: "",
    whatsapp: "", website: "", currentSoftware: "", painPoints: "", leadScore: 50,
    status: "New Lead", assignedSalesperson: SALESPEOPLE[0], notes: "",
  };
}

function ClinicForm({ initial, onSave, onCancel }) {
  const [f, setF] = useState(initial || emptyClinic());
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSave({ ...f, id: f.id || uid("cl") }); }}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Clinic Name" span><TextInput required value={f.clinicName} onChange={set("clinicName")} placeholder="e.g. Al Noor Medical Center" /></Field>
        <Field label="Country"><Select options={COUNTRIES} value={f.country} onChange={set("country")} /></Field>
        <Field label="City"><TextInput required value={f.city} onChange={set("city")} /></Field>
        <Field label="Specialty"><Select options={SPECIALTIES} value={f.specialty} onChange={set("specialty")} /></Field>
        <Field label="Status"><Select options={STAGES} value={f.status} onChange={set("status")} /></Field>
        <Field label="Number of Doctors"><TextInput type="number" min="0" value={f.numDoctors} onChange={set("numDoctors")} /></Field>
        <Field label="Number of Branches"><TextInput type="number" min="0" value={f.numBranches} onChange={set("numBranches")} /></Field>
        <Field label="Contact Person"><TextInput required value={f.contactPerson} onChange={set("contactPerson")} /></Field>
        <Field label="Position"><TextInput value={f.position} onChange={set("position")} /></Field>
        <Field label="Email"><TextInput type="email" value={f.email} onChange={set("email")} /></Field>
        <Field label="Mobile"><TextInput value={f.mobile} onChange={set("mobile")} /></Field>
        <Field label="WhatsApp"><TextInput value={f.whatsapp} onChange={set("whatsapp")} /></Field>
        <Field label="Website"><TextInput value={f.website} onChange={set("website")} /></Field>
        <Field label="Current Software"><TextInput value={f.currentSoftware} onChange={set("currentSoftware")} /></Field>
        <Field label="Lead Score (0–100)"><TextInput type="number" min="0" max="100" value={f.leadScore} onChange={set("leadScore")} /></Field>
        <Field label="Assigned Salesperson"><Select options={SALESPEOPLE} value={f.assignedSalesperson} onChange={set("assignedSalesperson")} /></Field>
        <Field label="Pain Points" span><TextArea value={f.painPoints} onChange={set("painPoints")} /></Field>
        <Field label="Notes" span><TextArea value={f.notes} onChange={set("notes")} /></Field>
      </div>
      <div className="flex justify-end gap-3 mt-6">
        <Btn variant="ghost" onClick={onCancel}>Cancel</Btn>
        <Btn variant="primary" type="submit">{initial ? "Save changes" : "Add clinic"}</Btn>
      </div>
    </form>
  );
}

/* ============================== SPREADSHEET IMPORT (Excel + CSV) ============================== */
/* Works for both .xlsx/.xls (via SheetJS) and .csv (via PapaParse), producing
   the same array-of-row-objects shape either way. Used by both the Clinics
   and Partners import buttons below. */
const CLINIC_FIELD_MAP = {
  clinicname: "clinicName", name: "clinicName",
  country: "country", city: "city", specialty: "specialty",
  numberofdoctors: "numDoctors", numdoctors: "numDoctors", doctors: "numDoctors",
  numberofbranches: "numBranches", numbranches: "numBranches", branches: "numBranches",
  contactperson: "contactPerson", contact: "contactPerson",
  position: "position", email: "email", mobile: "mobile", phone: "mobile",
  whatsapp: "whatsapp", website: "website",
  currentsoftware: "currentSoftware", painpoints: "painPoints",
  leadscore: "leadScore", score: "leadScore",
  status: "status", assignedsalesperson: "assignedSalesperson", salesperson: "assignedSalesperson",
  notes: "notes",
};

const PARTNER_FIELD_MAP = {
  companyname: "companyName", name: "companyName", company: "companyName",
  country: "country", category: "category",
  contactperson: "contactPerson", contact: "contactPerson",
  email: "email", mobile: "mobile", phone: "mobile", website: "website",
  status: "status", notes: "notes",
};

function normalizeHeader(h) {
  return String(h || "").toLowerCase().replace(/[^a-z0-9]/g, "");
}

function csvRowToClinic(row) {
  const rec = emptyClinic();
  Object.entries(row).forEach(([header, value]) => {
    const key = CLINIC_FIELD_MAP[normalizeHeader(header)];
    if (key && value != null && String(value).trim() !== "") rec[key] = String(value).trim();
  });
  rec.numDoctors = Number(rec.numDoctors) || 1;
  rec.numBranches = Number(rec.numBranches) || 1;
  rec.leadScore = Math.max(0, Math.min(100, Number(rec.leadScore) || 50));
  if (!STAGES.includes(rec.status)) rec.status = "New Lead";
  if (!COUNTRIES.includes(rec.country)) rec.country = rec.country || COUNTRIES[0];
  if (!SPECIALTIES.includes(rec.specialty)) rec.specialty = rec.specialty || SPECIALTIES[0];
  if (!rec.clinicName) return null;
  rec.id = uid("cl");
  return rec;
}

function csvRowToPartner(row) {
  const rec = emptyPartner();
  Object.entries(row).forEach(([header, value]) => {
    const key = PARTNER_FIELD_MAP[normalizeHeader(header)];
    if (key && value != null && String(value).trim() !== "") rec[key] = String(value).trim();
  });
  if (!PARTNER_STATUS.includes(rec.status)) rec.status = "Prospective";
  if (!PARTNER_CATEGORY.includes(rec.category)) rec.category = rec.category || PARTNER_CATEGORY[0];
  if (!COUNTRIES.includes(rec.country)) rec.country = rec.country || COUNTRIES[0];
  if (!rec.companyName) return null;
  rec.id = uid("pt");
  return rec;
}

/* Parses .xlsx/.xls via SheetJS or .csv via PapaParse, both resolving to the
   same array of { header: value } row objects, then calls onRows(rows). */
function parseSpreadsheetFile(file, onRows, onError) {
  const name = file.name.toLowerCase();
  if (name.endsWith(".csv")) {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => onRows(results.data || []),
      error: () => onError?.("Couldn't read that CSV file."),
    });
    return;
  }
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const wb = XLSX.read(e.target.result, { type: "array" });
      const sheet = wb.Sheets[wb.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json(sheet, { defval: "" });
      onRows(rows);
    } catch (err) {
      onError?.("Couldn't read that Excel file — make sure it's a valid .xlsx or .xls.");
    }
  };
  reader.onerror = () => onError?.("Couldn't read that file.");
  reader.readAsArrayBuffer(file);
}

function ImportSpreadsheetButton({ onImported, mapRow, itemLabel, itemLabelPlural }) {
  const fileRef = useRef(null);
  const [msg, setMsg] = useState(null);

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    parseSpreadsheetFile(
      file,
      (rows) => {
        const recs = rows.map(mapRow).filter(Boolean);
        recs.forEach((r) => onImported(r));
        const label = recs.length === 1 ? itemLabel : itemLabelPlural;
        setMsg(recs.length > 0 ? `Imported ${recs.length} ${label}.` : "No valid rows found in that file.");
        setTimeout(() => setMsg(null), 4000);
      },
      (errMsg) => { setMsg(errMsg); setTimeout(() => setMsg(null), 4000); }
    );
    e.target.value = "";
  };

  return (
    <div className="relative">
      <button
        onClick={() => fileRef.current?.click()}
        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border hover:bg-slate-50"
        style={{ borderColor: C.border, color: C.navy }}
        title={`Import ${itemLabelPlural} from an Excel or CSV file`}
      >
        <Upload size={14} style={{ color: C.green }} /> Import
      </button>
      <input ref={fileRef} type="file" accept=".csv,text/csv,.xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel" onChange={handleFile} className="hidden" />
      {msg && (
        <div className="absolute top-full mt-2 right-0 z-20 text-xs font-medium px-3 py-2 rounded-lg shadow-lg whitespace-nowrap" style={{ backgroundColor: C.navy, color: "#fff" }}>
          {msg}
        </div>
      )}
    </div>
  );
}

function ClinicsView({ clinics, opportunities, activities, insertRow, updateRow, deleteRow }) {
  const [search, setSearch] = useState("");
  const [countryF, setCountryF] = useState("");
  const [statusF, setStatusF] = useState("");
  const [editing, setEditing] = useState(null);
  const [adding, setAdding] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const [expanded, setExpanded] = useState(null);

  const filtered = clinics.filter((c) => {
    const q = search.toLowerCase();
    const matchQ = !q || c.clinicName.toLowerCase().includes(q) || c.contactPerson.toLowerCase().includes(q) || c.city.toLowerCase().includes(q);
    return matchQ && (!countryF || c.country === countryF) && (!statusF || c.status === statusF);
  });

  const columns = [
    { key: "clinicName", label: "Clinic Name" }, { key: "country", label: "Country" }, { key: "city", label: "City" },
    { key: "specialty", label: "Specialty" }, { key: "numDoctors", label: "Doctors" }, { key: "numBranches", label: "Branches" },
    { key: "contactPerson", label: "Contact Person" }, { key: "position", label: "Position" }, { key: "email", label: "Email" },
    { key: "mobile", label: "Mobile" }, { key: "whatsapp", label: "WhatsApp" }, { key: "website", label: "Website" },
    { key: "currentSoftware", label: "Current Software" }, { key: "painPoints", label: "Pain Points" },
    { key: "leadScore", label: "Lead Score" }, { key: "status", label: "Status" }, { key: "assignedSalesperson", label: "Salesperson" },
    { key: "notes", label: "Notes" },
  ];

  return (
    <div>
      <TableToolbar
        search={search} setSearch={setSearch} placeholder="Search clinics, contacts, cities..."
        filters={
          <>
            <FilterSelect value={countryF} onChange={setCountryF} options={COUNTRIES} allLabel="All countries" />
            <FilterSelect value={statusF} onChange={setStatusF} options={STAGES} allLabel="All statuses" />
          </>
        }
        exportNode={
          <div className="flex items-center gap-2">
            <ExportBar rows={filtered} columns={columns} filename="smartmanager-clinics" title="Clinics" />
            <ImportSpreadsheetButton onImported={(rec) => insertRow(rec)} mapRow={csvRowToClinic} itemLabel="clinic" itemLabelPlural="clinics" />
            <Btn variant="primary" icon={Plus} onClick={() => setAdding(true)}>Add Clinic</Btn>
          </div>
        }
      />

      <div className="rounded-2xl border bg-white overflow-hidden" style={{ borderColor: C.border }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ backgroundColor: C.bg }}>
                {["Clinic", "Location", "Specialty", "Contact", "Lead Score", "Status", "Salesperson", ""].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wide" style={{ color: C.slate }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <React.Fragment key={c.id}>
                  <tr className="border-t hover:bg-slate-50 cursor-pointer" style={{ borderColor: C.border }} onClick={() => setExpanded(expanded === c.id ? null : c.id)}>
                    <td className="px-4 py-3">
                      <div className="font-semibold" style={{ color: C.navy }}>{c.clinicName}</div>
                      <div className="text-xs" style={{ color: C.slateLight }}>{c.numDoctors} doctors · {c.numBranches} branches</div>
                    </td>
                    <td className="px-4 py-3" style={{ color: C.slate }}>{c.city}, {c.country}</td>
                    <td className="px-4 py-3"><Pill>{c.specialty}</Pill></td>
                    <td className="px-4 py-3">
                      <div style={{ color: C.navy }}>{c.contactPerson}</div>
                      <div className="text-xs" style={{ color: C.slateLight }}>{c.position}</div>
                    </td>
                    <td className="px-4 py-3"><ScoreBar score={Number(c.leadScore)} /></td>
                    <td className="px-4 py-3"><StageBadge stage={c.status} /></td>
                    <td className="px-4 py-3" style={{ color: C.slate }}>{c.assignedSalesperson}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1 justify-end" onClick={(e) => e.stopPropagation()}>
                        <IconButton title="Edit" onClick={() => setEditing(c)}><Pencil size={15} /></IconButton>
                        <IconButton title="Delete" danger onClick={() => setToDelete(c)}><Trash2 size={15} /></IconButton>
                      </div>
                    </td>
                  </tr>
                  {expanded === c.id && (
                    <tr className="border-t" style={{ borderColor: C.border, backgroundColor: C.greenTint }}>
                      <td colSpan={8} className="px-4 py-4">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div><div className="text-xs font-semibold" style={{ color: C.slate }}>Email</div><div style={{ color: C.navy }}>{c.email || "—"}</div></div>
                          <div><div className="text-xs font-semibold" style={{ color: C.slate }}>Mobile</div><div style={{ color: C.navy }}>{c.mobile || "—"}</div></div>
                          <div><div className="text-xs font-semibold" style={{ color: C.slate }}>WhatsApp</div><div style={{ color: C.navy }}>{c.whatsapp || "—"}</div></div>
                          <div><div className="text-xs font-semibold" style={{ color: C.slate }}>Website</div><div style={{ color: C.navy }}>{c.website || "—"}</div></div>
                          <div><div className="text-xs font-semibold" style={{ color: C.slate }}>Current Software</div><div style={{ color: C.navy }}>{c.currentSoftware || "—"}</div></div>
                          <div className="col-span-2 md:col-span-2"><div className="text-xs font-semibold" style={{ color: C.slate }}>Pain Points</div><div style={{ color: C.navy }}>{c.painPoints || "—"}</div></div>
                          <div className="col-span-2 md:col-span-4"><div className="text-xs font-semibold" style={{ color: C.slate }}>Notes</div><div style={{ color: C.navy }}>{c.notes || "—"}</div></div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5 pt-4 border-t" style={{ borderColor: "rgba(11,42,74,0.1)" }}>
                          <div>
                            <div className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: C.slate }}>Linked Opportunities</div>
                            <div className="space-y-2">
                              {opportunities.filter((o) => o.clinicId === c.id).map((o) => (
                                <div key={o.id} className="rounded-lg bg-white px-3 py-2 flex items-center justify-between" style={{ border: `1px solid ${C.border}` }}>
                                  <div>
                                    <div className="text-sm font-semibold" style={{ color: C.navy }}>{o.expectedPlan} · ${Number(o.monthlyRevenue).toLocaleString()}/mo</div>
                                    <div className="text-xs" style={{ color: C.slateLight }}>Closing {o.expectedClosingDate}</div>
                                  </div>
                                  <StageBadge stage={o.stage} />
                                </div>
                              ))}
                              {opportunities.filter((o) => o.clinicId === c.id).length === 0 && (
                                <div className="text-xs" style={{ color: C.slateLight }}>No opportunities linked yet.</div>
                              )}
                            </div>
                          </div>
                          <div>
                            <div className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: C.slate }}>Activity History</div>
                            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                              {activities.filter((a) => a.relatedId === c.id).sort((a, b) => new Date(b.activityDate) - new Date(a.activityDate)).map((a) => {
                                const Icon = activityIcon[a.type] || ActivityIcon;
                                return (
                                  <div key={a.id} className="rounded-lg bg-white px-3 py-2 flex items-center gap-2.5" style={{ border: `1px solid ${C.border}` }}>
                                    <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: C.greenTint }}>
                                      <Icon size={13} style={{ color: C.green }} />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                      <div className="text-sm font-medium" style={{ color: C.navy }}>{a.type} · {a.activityDate}</div>
                                      <div className="text-xs truncate" style={{ color: C.slateLight }}>{a.notes || "No notes"}</div>
                                    </div>
                                    <Pill color={a.status === "Completed" ? C.green : a.status === "Overdue" ? C.red : C.amber} bg="transparent">{a.status}</Pill>
                                  </div>
                                );
                              })}
                              {activities.filter((a) => a.relatedId === c.id).length === 0 && (
                                <div className="text-xs" style={{ color: C.slateLight }}>No activity logged yet.</div>
                              )}
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={8} className="px-4 py-10 text-center text-sm" style={{ color: C.slateLight }}>No clinics match your search or filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {(adding || editing) && (
        <Modal title={editing ? "Edit Clinic" : "Add Clinic"} onClose={() => { setAdding(false); setEditing(null); }} wide>
          <ClinicForm
            initial={editing}
            onCancel={() => { setAdding(false); setEditing(null); }}
            onSave={(rec) => {
              if (editing) updateRow(rec); else insertRow(rec);
              setAdding(false); setEditing(null);
            }}
          />
        </Modal>
      )}
      {toDelete && (
        <ConfirmDelete
          label={toDelete.clinicName}
          onCancel={() => setToDelete(null)}
          onConfirm={() => { deleteRow(toDelete.id); setToDelete(null); }}
        />
      )}
    </div>
  );
}

/* ============================== PARTNER FORM & VIEW ============================== */
function emptyPartner() {
  return { id: "", companyName: "", country: COUNTRIES[0], category: PARTNER_CATEGORY[0], contactPerson: "", email: "", mobile: "", website: "", status: "Prospective", notes: "" };
}

function PartnerForm({ initial, onSave, onCancel }) {
  const [f, setF] = useState(initial || emptyPartner());
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSave({ ...f, id: f.id || uid("pt") }); }}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Company Name" span><TextInput required value={f.companyName} onChange={set("companyName")} /></Field>
        <Field label="Country"><Select options={COUNTRIES} value={f.country} onChange={set("country")} /></Field>
        <Field label="Category"><Select options={PARTNER_CATEGORY} value={f.category} onChange={set("category")} /></Field>
        <Field label="Contact Person"><TextInput required value={f.contactPerson} onChange={set("contactPerson")} /></Field>
        <Field label="Status"><Select options={PARTNER_STATUS} value={f.status} onChange={set("status")} /></Field>
        <Field label="Email"><TextInput type="email" value={f.email} onChange={set("email")} /></Field>
        <Field label="Mobile"><TextInput value={f.mobile} onChange={set("mobile")} /></Field>
        <Field label="Website"><TextInput value={f.website} onChange={set("website")} /></Field>
        <Field label="Notes" span><TextArea value={f.notes} onChange={set("notes")} /></Field>
      </div>
      <div className="flex justify-end gap-3 mt-6">
        <Btn variant="ghost" onClick={onCancel}>Cancel</Btn>
        <Btn variant="primary" type="submit">{initial ? "Save changes" : "Add partner"}</Btn>
      </div>
    </form>
  );
}

function statusPillColors(status) {
  if (status === "Active") return { color: C.green, bg: C.greenTint };
  if (status === "Prospective") return { color: C.amber, bg: "#FBF0DF" };
  return { color: C.slate, bg: "#EEF1F3" };
}

function PartnersView({ partners, insertRow, updateRow, deleteRow }) {
  const [search, setSearch] = useState("");
  const [categoryF, setCategoryF] = useState("");
  const [statusF, setStatusF] = useState("");
  const [editing, setEditing] = useState(null);
  const [adding, setAdding] = useState(false);
  const [toDelete, setToDelete] = useState(null);

  const filtered = partners.filter((p) => {
    const q = search.toLowerCase();
    const matchQ = !q || p.companyName.toLowerCase().includes(q) || p.contactPerson.toLowerCase().includes(q);
    return matchQ && (!categoryF || p.category === categoryF) && (!statusF || p.status === statusF);
  });

  const columns = [
    { key: "companyName", label: "Company Name" }, { key: "country", label: "Country" }, { key: "category", label: "Category" },
    { key: "contactPerson", label: "Contact Person" }, { key: "email", label: "Email" }, { key: "mobile", label: "Mobile" },
    { key: "website", label: "Website" }, { key: "status", label: "Status" }, { key: "notes", label: "Notes" },
  ];

  return (
    <div>
      <TableToolbar
        search={search} setSearch={setSearch} placeholder="Search partners..."
        filters={
          <>
            <FilterSelect value={categoryF} onChange={setCategoryF} options={PARTNER_CATEGORY} allLabel="All categories" />
            <FilterSelect value={statusF} onChange={setStatusF} options={PARTNER_STATUS} allLabel="All statuses" />
          </>
        }
        exportNode={
          <div className="flex items-center gap-2">
            <ExportBar rows={filtered} columns={columns} filename="smartmanager-partners" title="Partners" />
            <ImportSpreadsheetButton onImported={(rec) => insertRow(rec)} mapRow={csvRowToPartner} itemLabel="partner" itemLabelPlural="partners" />
            <Btn variant="primary" icon={Plus} onClick={() => setAdding(true)}>Add Partner</Btn>
          </div>
        }
      />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((p) => {
          const sp = statusPillColors(p.status);
          return (
            <div key={p.id} className="rounded-2xl border bg-white p-5" style={{ borderColor: C.border }}>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white shrink-0" style={{ backgroundColor: C.navySoft }}>
                    {p.companyName.slice(0, 1)}
                  </div>
                  <div>
                    <div className="font-semibold" style={{ color: C.navy }}>{p.companyName}</div>
                    <div className="text-xs" style={{ color: C.slateLight }}>{p.country}</div>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <IconButton title="Edit" onClick={() => setEditing(p)}><Pencil size={14} /></IconButton>
                  <IconButton title="Delete" danger onClick={() => setToDelete(p)}><Trash2 size={14} /></IconButton>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <Pill>{p.category}</Pill>
                <Pill color={sp.color} bg={sp.bg}>{p.status}</Pill>
              </div>
              <div className="mt-3 space-y-1.5 text-sm">
                <div className="flex items-center gap-2" style={{ color: C.slate }}><Users size={13} /> {p.contactPerson}</div>
                <div className="flex items-center gap-2" style={{ color: C.slate }}><Mail size={13} /> {p.email || "—"}</div>
                <div className="flex items-center gap-2" style={{ color: C.slate }}><Phone size={13} /> {p.mobile || "—"}</div>
                {p.website && <div className="flex items-center gap-2" style={{ color: C.slate }}><Globe size={13} /> {p.website}</div>}
              </div>
              {p.notes && <p className="text-xs mt-3 pt-3 border-t" style={{ color: C.slateLight, borderColor: C.border }}>{p.notes}</p>}
            </div>
          );
        })}
        {filtered.length === 0 && <div className="col-span-full text-center py-10 text-sm" style={{ color: C.slateLight }}>No partners match your search or filters.</div>}
      </div>

      {(adding || editing) && (
        <Modal title={editing ? "Edit Partner" : "Add Partner"} onClose={() => { setAdding(false); setEditing(null); }}>
          <PartnerForm
            initial={editing}
            onCancel={() => { setAdding(false); setEditing(null); }}
            onSave={(rec) => {
              if (editing) updateRow(rec); else insertRow(rec);
              setAdding(false); setEditing(null);
            }}
          />
        </Modal>
      )}
      {toDelete && (
        <ConfirmDelete label={toDelete.companyName} onCancel={() => setToDelete(null)}
          onConfirm={() => { deleteRow(toDelete.id); setToDelete(null); }} />
      )}
    </div>
  );
}

/* ============================== OPPORTUNITY FORM & VIEW ============================== */
function emptyOpp(clinics) {
  return { id: "", clinicId: clinics[0]?.id || "", expectedPlan: PLANS[0], monthlyRevenue: 500, probability: 20, stage: "New Lead", expectedClosingDate: new Date().toISOString().slice(0, 10), notes: "" };
}

function OppForm({ initial, clinics, onSave, onCancel }) {
  const [f, setF] = useState(initial || emptyOpp(clinics));
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSave({ ...f, id: f.id || uid("op") }); }}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Clinic" span>
          <Select options={clinics.map((c) => c.clinicName)} value={clinics.find((c) => c.id === f.clinicId)?.clinicName || ""}
            onChange={(e) => setF({ ...f, clinicId: clinics.find((c) => c.clinicName === e.target.value)?.id })} />
        </Field>
        <Field label="Expected Plan"><Select options={PLANS} value={f.expectedPlan} onChange={set("expectedPlan")} /></Field>
        <Field label="Monthly Revenue ($)"><TextInput type="number" min="0" value={f.monthlyRevenue} onChange={set("monthlyRevenue")} /></Field>
        <Field label="Probability to Close (%)"><TextInput type="number" min="0" max="100" value={f.probability} onChange={set("probability")} /></Field>
        <Field label="Stage"><Select options={STAGES} value={f.stage} onChange={set("stage")} /></Field>
        <Field label="Expected Closing Date"><TextInput type="date" value={f.expectedClosingDate} onChange={set("expectedClosingDate")} /></Field>
        <Field label="Notes" span><TextArea value={f.notes} onChange={set("notes")} /></Field>
      </div>
      <div className="flex justify-end gap-3 mt-6">
        <Btn variant="ghost" onClick={onCancel}>Cancel</Btn>
        <Btn variant="primary" type="submit">{initial ? "Save changes" : "Add opportunity"}</Btn>
      </div>
    </form>
  );
}

function OpportunitiesView({ opportunities, clinics, insertRow, updateRow, deleteRow }) {
  const [search, setSearch] = useState("");
  const [stageF, setStageF] = useState("");
  const [editing, setEditing] = useState(null);
  const [adding, setAdding] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const [layout, setLayout] = useState("board");

  const clinicById = useMemo(() => Object.fromEntries(clinics.map((c) => [c.id, c])), [clinics]);

  const filtered = opportunities.filter((o) => {
    const cname = clinicById[o.clinicId]?.clinicName || "";
    const q = search.toLowerCase();
    const matchQ = !q || cname.toLowerCase().includes(q) || o.expectedPlan.toLowerCase().includes(q);
    return matchQ && (!stageF || o.stage === stageF);
  });

  const columns = [
    { key: "clinic", label: "Clinic", get: (o) => clinicById[o.clinicId]?.clinicName || "" },
    { key: "expectedPlan", label: "Expected Plan" }, { key: "monthlyRevenue", label: "Monthly Revenue" },
    { key: "probability", label: "Probability %" }, { key: "stage", label: "Stage" },
    { key: "expectedClosingDate", label: "Expected Closing Date" }, { key: "notes", label: "Notes" },
  ];

  return (
    <div>
      <TableToolbar
        search={search} setSearch={setSearch} placeholder="Search opportunities..."
        filters={
          <>
            <FilterSelect value={stageF} onChange={setStageF} options={STAGES} allLabel="All stages" />
            <div className="flex rounded-lg border overflow-hidden" style={{ borderColor: C.border }}>
              <button onClick={() => setLayout("board")} className="px-3 py-2 text-xs font-semibold" style={{ backgroundColor: layout === "board" ? C.navy : "transparent", color: layout === "board" ? "#fff" : C.slate }}>Board</button>
              <button onClick={() => setLayout("table")} className="px-3 py-2 text-xs font-semibold" style={{ backgroundColor: layout === "table" ? C.navy : "transparent", color: layout === "table" ? "#fff" : C.slate }}>Table</button>
            </div>
          </>
        }
        exportNode={
          <div className="flex items-center gap-2">
            <ExportBar rows={filtered} columns={columns} filename="smartmanager-opportunities" title="Opportunities" />
            <Btn variant="primary" icon={Plus} onClick={() => setAdding(true)}>Add Opportunity</Btn>
          </div>
        }
      />

      {layout === "board" ? (
        <div className="flex gap-3 overflow-x-auto pb-2">
          {STAGES.map((stage) => {
            const items = filtered.filter((o) => o.stage === stage);
            const total = items.reduce((s, o) => s + Number(o.monthlyRevenue || 0), 0);
            return (
              <div key={stage} className="w-64 shrink-0">
                <div className="flex items-center justify-between mb-2 px-1">
                  <div className="text-xs font-semibold flex items-center gap-1.5" style={{ color: STAGE_COLORS[stage] }}>
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: STAGE_COLORS[stage] }} />{stage}
                  </div>
                  <span className="text-xs font-mono" style={{ color: C.slateLight }}>{items.length}</span>
                </div>
                <div className="rounded-xl p-2 space-y-2 min-h-[100px]" style={{ backgroundColor: C.bg }}>
                  {items.map((o) => (
                    <div key={o.id} className="rounded-xl bg-white p-3 border cursor-pointer hover:shadow-sm" style={{ borderColor: C.border }} onClick={() => setEditing(o)}>
                      <div className="text-sm font-semibold" style={{ color: C.navy }}>{clinicById[o.clinicId]?.clinicName || "Unknown clinic"}</div>
                      <div className="text-xs mt-1" style={{ color: C.slate }}>{o.expectedPlan} · ${Number(o.monthlyRevenue).toLocaleString()}/mo</div>
                      <div className="flex items-center justify-between mt-2">
                        <ScoreBar score={Number(o.probability)} />
                        <span className="text-[10px]" style={{ color: C.slateLight }}>{o.expectedClosingDate}</span>
                      </div>
                    </div>
                  ))}
                  {items.length === 0 && <div className="text-xs text-center py-4" style={{ color: C.slateLight }}>No deals</div>}
                </div>
                <div className="text-[11px] font-semibold mt-1.5 px-1" style={{ color: C.slateLight }}>${total.toLocaleString()}/mo</div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border bg-white overflow-hidden" style={{ borderColor: C.border }}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ backgroundColor: C.bg }}>
                  {["Clinic", "Plan", "Monthly Revenue", "Probability", "Stage", "Closing Date", ""].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wide" style={{ color: C.slate }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((o) => (
                  <tr key={o.id} className="border-t hover:bg-slate-50" style={{ borderColor: C.border }}>
                    <td className="px-4 py-3 font-semibold" style={{ color: C.navy }}>{clinicById[o.clinicId]?.clinicName || "—"}</td>
                    <td className="px-4 py-3" style={{ color: C.slate }}>{o.expectedPlan}</td>
                    <td className="px-4 py-3 font-mono" style={{ color: C.navy }}>${Number(o.monthlyRevenue).toLocaleString()}</td>
                    <td className="px-4 py-3"><ScoreBar score={Number(o.probability)} /></td>
                    <td className="px-4 py-3"><StageBadge stage={o.stage} /></td>
                    <td className="px-4 py-3" style={{ color: C.slate }}>{o.expectedClosingDate}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1 justify-end">
                        <IconButton title="Edit" onClick={() => setEditing(o)}><Pencil size={15} /></IconButton>
                        <IconButton title="Delete" danger onClick={() => setToDelete(o)}><Trash2 size={15} /></IconButton>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && <tr><td colSpan={7} className="px-4 py-10 text-center text-sm" style={{ color: C.slateLight }}>No opportunities match your search or filters.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {(adding || editing) && (
        <Modal title={editing ? "Edit Opportunity" : "Add Opportunity"} onClose={() => { setAdding(false); setEditing(null); }} wide>
          <OppForm
            initial={editing} clinics={clinics}
            onCancel={() => { setAdding(false); setEditing(null); }}
            onSave={(rec) => {
              if (editing) updateRow(rec); else insertRow(rec);
              setAdding(false); setEditing(null);
            }}
          />
        </Modal>
      )}
      {toDelete && (
        <ConfirmDelete label={clinicById[toDelete.clinicId]?.clinicName || "this opportunity"} onCancel={() => setToDelete(null)}
          onConfirm={() => { deleteRow(toDelete.id); setToDelete(null); }} />
      )}
    </div>
  );
}

/* ============================== ACTIVITIES FORM & VIEW ============================== */
function emptyActivity(clinics) {
  return { id: "", type: "Call", relatedId: clinics[0]?.id || "", relatedType: "clinic", relatedName: clinics[0]?.clinicName || "", activityDate: new Date().toISOString().slice(0, 10), nextFollowup: new Date().toISOString().slice(0, 10), status: "Pending", notes: "" };
}

const activityIcon = { Call: Phone, Email: Mail, WhatsApp: MessageCircle, Meeting: Users, Demo: ActivityIcon };

function ActivityForm({ initial, clinics, partners, onSave, onCancel }) {
  const [f, setF] = useState(initial || emptyActivity(clinics));
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const relatedOptions = [...clinics.map((c) => ({ id: c.id, name: c.clinicName, type: "clinic" })), ...partners.map((p) => ({ id: p.id, name: p.companyName, type: "partner" }))];
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSave({ ...f, id: f.id || uid("ac") }); }}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Type"><Select options={ACTIVITY_TYPES} value={f.type} onChange={set("type")} /></Field>
        <Field label="Related To">
          <Select
            options={relatedOptions.map((r) => r.name)}
            value={f.relatedName}
            onChange={(e) => {
              const r = relatedOptions.find((r) => r.name === e.target.value);
              setF({ ...f, relatedName: r.name, relatedId: r.id, relatedType: r.type });
            }}
          />
        </Field>
        <Field label="Activity Date"><TextInput type="date" value={f.activityDate} onChange={set("activityDate")} /></Field>
        <Field label="Next Follow-up"><TextInput type="date" value={f.nextFollowup} onChange={set("nextFollowup")} /></Field>
        <Field label="Status" span><Select options={ACTIVITY_STATUS} value={f.status} onChange={set("status")} /></Field>
        <Field label="Notes" span><TextArea value={f.notes} onChange={set("notes")} /></Field>
      </div>
      <div className="flex justify-end gap-3 mt-6">
        <Btn variant="ghost" onClick={onCancel}>Cancel</Btn>
        <Btn variant="primary" type="submit">{initial ? "Save changes" : "Add activity"}</Btn>
      </div>
    </form>
  );
}

function ActivitiesView({ activities, clinics, partners, insertRow, updateRow, deleteRow }) {
  const [search, setSearch] = useState("");
  const [typeF, setTypeF] = useState("");
  const [statusF, setStatusF] = useState("");
  const [editing, setEditing] = useState(null);
  const [adding, setAdding] = useState(false);
  const [toDelete, setToDelete] = useState(null);

  const filtered = activities
    .filter((a) => {
      const q = search.toLowerCase();
      const matchQ = !q || a.relatedName.toLowerCase().includes(q) || a.notes.toLowerCase().includes(q);
      return matchQ && (!typeF || a.type === typeF) && (!statusF || a.status === statusF);
    })
    .sort((a, b) => new Date(b.activityDate) - new Date(a.activityDate));

  const columns = [
    { key: "type", label: "Type" }, { key: "relatedName", label: "Related To" }, { key: "activityDate", label: "Activity Date" },
    { key: "nextFollowup", label: "Next Follow-up" }, { key: "status", label: "Status" }, { key: "notes", label: "Notes" },
  ];

  const statusColor = (s) => s === "Completed" ? C.green : s === "Overdue" ? C.red : C.amber;

  return (
    <div>
      <TableToolbar
        search={search} setSearch={setSearch} placeholder="Search activities..."
        filters={
          <>
            <FilterSelect value={typeF} onChange={setTypeF} options={ACTIVITY_TYPES} allLabel="All types" />
            <FilterSelect value={statusF} onChange={setStatusF} options={ACTIVITY_STATUS} allLabel="All statuses" />
          </>
        }
        exportNode={
          <div className="flex items-center gap-2">
            <ExportBar rows={filtered} columns={columns} filename="smartmanager-activities" title="Activities" />
            <Btn variant="primary" icon={Plus} onClick={() => setAdding(true)}>Log Activity</Btn>
          </div>
        }
      />
      <div className="rounded-2xl border bg-white overflow-hidden" style={{ borderColor: C.border }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ backgroundColor: C.bg }}>
                {["Type", "Related To", "Activity Date", "Next Follow-up", "Status", "Notes", ""].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wide" style={{ color: C.slate }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((a) => {
                const Icon = activityIcon[a.type] || ActivityIcon;
                return (
                  <tr key={a.id} className="border-t hover:bg-slate-50" style={{ borderColor: C.border }}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: C.greenTint }}>
                          <Icon size={13} style={{ color: C.green }} />
                        </div>
                        <span style={{ color: C.navy }} className="font-medium">{a.type}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3" style={{ color: C.navy }}>{a.relatedName}</td>
                    <td className="px-4 py-3" style={{ color: C.slate }}>{a.activityDate}</td>
                    <td className="px-4 py-3" style={{ color: C.slate }}>{a.nextFollowup}</td>
                    <td className="px-4 py-3"><Pill color={statusColor(a.status)} bg={statusColor(a.status) + "1A"}>{a.status}</Pill></td>
                    <td className="px-4 py-3 max-w-xs truncate" style={{ color: C.slateLight }}>{a.notes}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1 justify-end">
                        <IconButton title="Edit" onClick={() => setEditing(a)}><Pencil size={15} /></IconButton>
                        <IconButton title="Delete" danger onClick={() => setToDelete(a)}><Trash2 size={15} /></IconButton>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && <tr><td colSpan={7} className="px-4 py-10 text-center text-sm" style={{ color: C.slateLight }}>No activities match your search or filters.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {(adding || editing) && (
        <Modal title={editing ? "Edit Activity" : "Log Activity"} onClose={() => { setAdding(false); setEditing(null); }}>
          <ActivityForm
            initial={editing} clinics={clinics} partners={partners}
            onCancel={() => { setAdding(false); setEditing(null); }}
            onSave={(rec) => {
              if (editing) updateRow(rec); else insertRow(rec);
              setAdding(false); setEditing(null);
            }}
          />
        </Modal>
      )}
      {toDelete && (
        <ConfirmDelete label={`${toDelete.type} · ${toDelete.relatedName}`} onCancel={() => setToDelete(null)}
          onConfirm={() => { deleteRow(toDelete.id); setToDelete(null); }} />
      )}
    </div>
  );
}

/* ============================== REPORTS ============================== */
function ReportCard({ title, children, exportNode }) {
  return (
    <div className="rounded-2xl border bg-white p-5" style={{ borderColor: C.border }}>
      <div className="flex items-center justify-between mb-4">
        <div className="text-sm font-semibold" style={{ color: C.navy, fontFamily: "'Space Grotesk', sans-serif" }}>{title}</div>
        {exportNode}
      </div>
      {children}
    </div>
  );
}

function ReportsView({ clinics, opportunities }) {
  const byCountry = useMemo(() => {
    const m = {};
    clinics.forEach((c) => { m[c.country] = (m[c.country] || 0) + 1; });
    return Object.entries(m).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
  }, [clinics]);

  const bySpecialty = useMemo(() => {
    const m = {};
    clinics.forEach((c) => { m[c.specialty] = (m[c.specialty] || 0) + 1; });
    return Object.entries(m).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
  }, [clinics]);

  const funnel = useMemo(() => {
    return STAGES.filter((s) => s !== "Lost").map((stage) => ({
      name: stage,
      value: opportunities.filter((o) => o.stage === stage).length,
      fill: STAGE_COLORS[stage],
    }));
  }, [opportunities]);

  const revenueForecast = useMemo(() => {
    const m = {};
    opportunities.filter((o) => o.stage !== "Lost").forEach((o) => {
      const month = (o.expectedClosingDate || "").slice(0, 7);
      const weighted = Number(o.monthlyRevenue || 0) * Number(o.probability || 0) / 100;
      m[month] = (m[month] || 0) + weighted;
    });
    return Object.entries(m).sort(([a], [b]) => a.localeCompare(b)).map(([month, value]) => ({ month, value: Math.round(value) }));
  }, [opportunities]);

  const countryCols = [{ key: "name", label: "Country" }, { key: "value", label: "Leads" }];
  const specCols = [{ key: "name", label: "Specialty" }, { key: "value", label: "Leads" }];
  const funnelCols = [{ key: "name", label: "Stage" }, { key: "value", label: "Opportunities" }];
  const revCols = [{ key: "month", label: "Month" }, { key: "value", label: "Forecast ($)" }];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <ReportCard title="Leads by Country" exportNode={<ExportBar rows={byCountry} columns={countryCols} filename="leads-by-country" title="Leads by Country" />}>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={byCountry} layout="vertical" margin={{ left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.border} horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 11, fill: C.slate }} />
            <YAxis type="category" dataKey="name" width={110} tick={{ fontSize: 11, fill: C.slate }} />
            <Tooltip />
            <Bar dataKey="value" fill={C.green} radius={[0, 6, 6, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ReportCard>

      <ReportCard title="Leads by Specialty" exportNode={<ExportBar rows={bySpecialty} columns={specCols} filename="leads-by-specialty" title="Leads by Specialty" />}>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={bySpecialty} layout="vertical" margin={{ left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.border} horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 11, fill: C.slate }} />
            <YAxis type="category" dataKey="name" width={110} tick={{ fontSize: 11, fill: C.slate }} />
            <Tooltip />
            <Bar dataKey="value" fill={C.navySoft} radius={[0, 6, 6, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ReportCard>

      <ReportCard title="Sales Funnel" exportNode={<ExportBar rows={funnel} columns={funnelCols} filename="sales-funnel" title="Sales Funnel" />}>
        <ResponsiveContainer width="100%" height={280}>
          <FunnelChart>
            <Tooltip />
            <Funnel dataKey="value" data={funnel} isAnimationActive>
              <LabelList position="right" dataKey="name" fill={C.navy} stroke="none" fontSize={11} />
              {funnel.map((f, i) => <Cell key={i} fill={f.fill} />)}
            </Funnel>
          </FunnelChart>
        </ResponsiveContainer>
      </ReportCard>

      <ReportCard title="Revenue Forecast" exportNode={<ExportBar rows={revenueForecast} columns={revCols} filename="revenue-forecast" title="Revenue Forecast" />}>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={revenueForecast} margin={{ left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: C.slate }} />
            <YAxis tick={{ fontSize: 11, fill: C.slate }} />
            <Tooltip formatter={(v) => `$${v.toLocaleString()}`} />
            <Line type="monotone" dataKey="value" stroke={C.green} strokeWidth={2.5} dot={{ fill: C.green, r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </ReportCard>
    </div>
  );
}

/* ============================== APP ROOT ============================== */
const VIEW_TITLES = {
  dashboard: "Dashboard", clinics: "Clinics", partners: "Partners",
  opportunities: "Opportunities", activities: "Activities", reports: "Reports",
};
const VIEW_SUB = {
  dashboard: "Your pipeline at a glance",
  clinics: "Every clinic lead, in one place",
  partners: "Resellers, referral and technology partners",
  opportunities: "Track deals from first contact to close",
  activities: "Calls, emails, WhatsApp, meetings and demos",
  reports: "Pipeline performance and forecasts",
};

export default function App() {
  const [view, setView] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [logoUrl, setLogoUrl] = useState(() => {
    try { return window.localStorage.getItem("smartmanager-crm:logo") || DEFAULT_LOGO; } catch (e) { return DEFAULT_LOGO; }
  });

  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    if (!supabase) { setAuthLoading(false); return; }
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthLoading(false);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });
    return () => listener?.subscription?.unsubscribe();
  }, []);

  const isLoggedIn = !!session;

  const clinicsT = useSupabaseTable("clinics", undefined, isLoggedIn);
  const partnersT = useSupabaseTable("partners", undefined, isLoggedIn);
  const oppsT = useSupabaseTable("opportunities", clinicsT.rows, isLoggedIn);
  const activitiesT = useSupabaseTable("activities", clinicsT.rows, isLoggedIn);

  useEffect(() => {
    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.href = logoUrl || DEFAULT_LOGO;
  }, [logoUrl]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => { setMobileNavOpen(false); }, [view]);

  if (!supabaseConfigured) {
    return <SetupNotice messages={["Supabase is not configured — set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY."]} />;
  }

  if (authLoading) {
    return (
      <div className="w-full h-screen flex items-center justify-center" style={{ backgroundColor: C.bg }}>
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center animate-pulse" style={{ backgroundColor: C.green }}>
            <Stethoscope size={20} color="#fff" />
          </div>
          <div className="text-sm font-medium" style={{ color: C.navy }}>Checking sign-in…</div>
        </div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return <LoginScreen logoUrl={logoUrl} />;
  }

  const allReady = clinicsT.ready && partnersT.ready && oppsT.ready && activitiesT.ready;
  const anyError = clinicsT.error || partnersT.error || oppsT.error || activitiesT.error;

  if (!allReady) {
    return (
      <div className="w-full h-screen flex items-center justify-center" style={{ backgroundColor: C.bg }}>
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center animate-pulse" style={{ backgroundColor: C.green }}>
            <Stethoscope size={20} color="#fff" />
          </div>
          <div className="text-sm font-medium" style={{ color: C.navy }}>Loading SmartManager CRM…</div>
        </div>
      </div>
    );
  }

  if (anyError) {
    return <SetupNotice messages={[clinicsT.error, partnersT.error, oppsT.error, activitiesT.error]} />;
  }

  const clinics = clinicsT.rows, partners = partnersT.rows, opportunities = oppsT.rows, activities = activitiesT.rows;
  const overdueCount = activities.filter((a) => a.status !== "Completed" && new Date(a.nextFollowup) < new Date(new Date().toDateString())).length;
  const userEmail = session.user?.email || "Signed in";
  const userInitials = userEmail.slice(0, 2).toUpperCase();

  return (
    <div className="w-full h-screen flex overflow-hidden" style={{ backgroundColor: C.bg, fontFamily: "'Inter', sans-serif" }}>
      {/* Mobile drawer backdrop */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-30 md:hidden" style={{ backgroundColor: "rgba(8,29,53,0.5)" }} onClick={() => setMobileNavOpen(false)} />
      )}
      <div
        className={
          "h-full fixed inset-y-0 left-0 z-40 md:static md:z-auto transition-transform duration-200 " +
          (mobileNavOpen ? "translate-x-0" : "-translate-x-full") + " md:translate-x-0"
        }
      >
        <Sidebar
          view={view} setView={setView} collapsed={collapsed} setCollapsed={setCollapsed}
          logoUrl={logoUrl} badges={{ activities: overdueCount }}
          onLogoChange={(dataUrl) => {
            setLogoUrl(dataUrl);
            try { window.localStorage.setItem("smartmanager-crm:logo", dataUrl); } catch (e) { /* ignore */ }
          }}
        />
      </div>
      <div className="flex-1 flex flex-col min-w-0">
        <div className="flex items-center justify-between px-4 sm:px-8 py-4 sm:py-6 border-b bg-white shrink-0" style={{ borderColor: C.border }}>
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileNavOpen(true)}
              className="md:hidden shrink-0 p-2 rounded-lg border"
              style={{ borderColor: C.border, color: C.navy }}
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>
            <div className="min-w-0">
              <h1 className="text-lg sm:text-2xl font-bold truncate" style={{ color: C.navy, fontFamily: "'Space Grotesk', sans-serif" }}>{VIEW_TITLES[view]}</h1>
              <p className="text-xs sm:text-sm mt-0.5 hidden sm:block" style={{ color: C.slate }}>{VIEW_SUB[view]}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              onClick={() => setCommandOpen(true)}
              className="hidden md:flex items-center gap-2 px-3 py-2 rounded-lg border text-sm"
              style={{ borderColor: C.border, color: C.slateLight }}
            >
              <Search size={14} />
              <span>Quick search</span>
              <kbd className="text-[10px] px-1.5 py-0.5 rounded border font-mono ml-2" style={{ borderColor: C.border }}>{navigator.platform?.includes("Mac") ? "⌘K" : "Ctrl K"}</kbd>
            </button>
            <button onClick={() => setCommandOpen(true)} className="md:hidden p-2 rounded-lg border" style={{ borderColor: C.border, color: C.navy }} aria-label="Search">
              <Search size={16} />
            </button>
            <div className="text-right hidden sm:block max-w-[160px]">
              <div className="text-sm font-semibold truncate" style={{ color: C.navy }}>{userEmail}</div>
              <div className="text-xs" style={{ color: C.slateLight }}>Sales Team</div>
            </div>
            <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm text-white shrink-0" style={{ backgroundColor: C.green }}>{userInitials}</div>
            <IconButton title="Sign out" onClick={() => supabase.auth.signOut()}>
              <LogOut size={16} />
            </IconButton>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-4 sm:py-6">
          {view === "dashboard" && <Dashboard clinics={clinics} partners={partners} opportunities={opportunities} activities={activities} setView={setView} />}
          {view === "clinics" && <ClinicsView clinics={clinics} opportunities={opportunities} activities={activities} insertRow={clinicsT.insertRow} updateRow={clinicsT.updateRow} deleteRow={clinicsT.deleteRow} />}
          {view === "partners" && <PartnersView partners={partners} insertRow={partnersT.insertRow} updateRow={partnersT.updateRow} deleteRow={partnersT.deleteRow} />}
          {view === "opportunities" && <OpportunitiesView opportunities={opportunities} clinics={clinics} insertRow={oppsT.insertRow} updateRow={oppsT.updateRow} deleteRow={oppsT.deleteRow} />}
          {view === "activities" && <ActivitiesView activities={activities} clinics={clinics} partners={partners} insertRow={activitiesT.insertRow} updateRow={activitiesT.updateRow} deleteRow={activitiesT.deleteRow} />}
          {view === "reports" && <ReportsView clinics={clinics} opportunities={opportunities} />}
        </div>
      </div>
      <CommandSearch
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        clinics={clinics} partners={partners} opportunities={opportunities} activities={activities}
        setView={setView}
      />
    </div>
  );
}
