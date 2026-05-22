#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
健身房会员管理系统演示脚本
展示系统的主要功能和使用方法
"""

import sys
import os
import json
from datetime import datetime, timedelta

# 添加当前目录到Python路径
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

def create_demo_data():
    """创建演示数据"""
    demo_data = {
        "members": [
            {
                "member_id": "demo-member-001",
                "name": "张三",
                "id_card": "110101199001011234",
                "phone": "13800138001",
                "join_date": "2024-01-01",
                "member_type": "高级会员",
                "expiry_date": "2025-01-01",
                "is_active": True,
                "violation_count": 0
            },
            {
                "member_id": "demo-member-002",
                "name": "李四",
                "id_card": "110101199002021234",
                "phone": "13800138002",
                "join_date": "2024-02-01",
                "member_type": "基础会员",
                "expiry_date": "2024-08-01",
                "is_active": True,
                "violation_count": 1
            }
        ],
        "courses": [
            {
                "course_id": "demo-course-001",
                "name": "瑜伽课",
                "coach": "王教练",
                "course_time": "2024-12-25 10:00",
                "max_capacity": 20,
                "current_bookings": 5,
                "course_type": "团课"
            },
            {
                "course_id": "demo-course-002",
                "name": "有氧操",
                "coach": "李教练",
                "course_time": "2024-12-25 14:00",
                "max_capacity": 15,
                "current_bookings": 8,
                "course_type": "团课"
            }
        ],
        "bookings": [
            {
                "booking_id": "demo-booking-001",
                "member_id": "demo-member-001",
                "course_id": "demo-course-001",
                "booking_time": "2024-12-20 09:00:00",
                "status": "已预约",
                "check_in_time": None
            }
        ],
        "personal_trainings": [
            {
                "pt_id": "demo-pt-001",
                "coach_name": "赵教练",
                "member_id": "demo-member-001",
                "sessions_total": 10,
                "sessions_used": 3,
                "sessions_remaining": 7,
                "expiry_date": "2025-06-01"
            }
        ],
        "payments": [
            {
                "payment_id": "demo-payment-001",
                "member_id": "demo-member-001",
                "amount": 1200.0,
                "payment_type": "会员费",
                "payment_date": "2024-01-01 10:00:00",
                "status": "已支付",
                "description": "高级会员年费"
            }
        ]
    }

    # 保存演示数据到文件
    with open("gym_data.json", "w", encoding="utf-8") as f:
        json.dump(demo_data, f, ensure_ascii=False, indent=2)

    print("✓ 演示数据创建成功")
    return demo_data


def display_system_info():
    """显示系统信息"""
    print("\n" + "="*60)
    print("    健身房会员管理系统 - 演示版本")
    print("="*60)
    print("系统功能:")
    print("  ✓ 会员信息管理")
    print("  ✓ 课程管理")
    print("  ✓ 预约管理")
    print("  ✓ 私教管理")
    print("  ✓ 收费管理")
    print("  ✓ 统计报表")
    print("  ✓ 异常处理")
    print("  ✓ 数据持久化")
    print("="*60)


def display_demo_data(demo_data):
    """显示演示数据"""
    print("\n📊 演示数据概览:")

    # 会员信息
    print(f"\n👥 会员信息 ({len(demo_data['members'])}人):")
    for member in demo_data['members']:
        status = "有效" if member['is_active'] else "无效"
        print(f"  • {member['name']} ({member['member_type']}) - {status}")

    # 课程信息
    print(f"\n🏃 课程信息 ({len(demo_data['courses'])}门):")
    for course in demo_data['courses']:
        print(f"  • {course['name']} - {course['coach']} ({course['current_bookings']}/{course['max_capacity']}人)")

    # 预约信息
    print(f"\n📅 预约信息 ({len(demo_data['bookings'])}条):")
    for booking in demo_data['bookings']:
        print(f"  • 预约ID: {booking['booking_id']} - 状态: {booking['status']}")

    # 私教信息
    print(f"\n💪 私教信息 ({len(demo_data['personal_trainings'])}条):")
    for pt in demo_data['personal_trainings']:
        print(f"  • {pt['coach_name']}教练 - 剩余{pt['sessions_remaining']}课时")

    # 收费信息
    print(f"\n💰 收费信息 ({len(demo_data['payments'])}条):")
    total_revenue = sum(p['amount'] for p in demo_data['payments'] if p['status'] == '已支付')
    print(f"  • 总收入: ¥{total_revenue}")


def show_usage_instructions():
    """显示使用说明"""
    print("\n📖 使用说明:")
    print("\n1. 启动系统:")
    print("   python gym_management_system.py")

    print("\n2. 主要功能:")
    print("   • 会员管理: 添加、查看、续费会员")
    print("   • 课程管理: 创建、查看健身课程")
    print("   • 预约管理: 预约课程、签到、取消")
    print("   • 私教管理: 购买、使用私教课时")
    print("   • 收费管理: 创建、确认收费记录")
    print("   • 统计报表: 查看各类统计数据")

    print("\n3. 系统特性:")
    print("   • 数据自动保存到 gym_data.json")
    print("   • 支持会员状态验证")
    print("   • 重复预约检测")
    print("   • 爽约惩罚机制")
    print("   • 课程容量控制")

    print("\n4. 会员类型:")
    print("   • 基础会员: 6个月有效期")
    print("   • 高级会员: 12个月有效期")
    print("   • VIP会员: 24个月有效期")


def run_demo():
    """运行演示"""
    try:
        # 显示系统信息
        display_system_info()

        # 创建演示数据
        demo_data = create_demo_data()

        # 显示演示数据
        display_demo_data(demo_data)

        # 显示使用说明
        show_usage_instructions()

        print("\n" + "="*60)
        print("🎉 演示完成！现在可以启动主系统进行操作。")
        print("运行: python gym_management_system.py")
        print("="*60)

        # 询问是否启动主系统
        choice = input("\n是否立即启动主系统？(y/n): ").strip().lower()
        if choice in ['y', 'yes', '是']:
            print("\n启动主系统...")
            os.system("python gym_management_system.py")

    except Exception as e:
        print(f"\n❌ 演示运行失败: {e}")
        import traceback
        traceback.print_exc()


if __name__ == "__main__":
    run_demo()