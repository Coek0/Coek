#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
简单测试脚本，验证系统基本功能
"""

import sys
import os

# 添加当前目录到Python路径
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

try:
    # 导入系统模块
    from gym_management_system import GymManagementSystem, MemberType
    print("✓ 成功导入系统模块")

    # 创建系统实例
    print("正在创建系统实例...")
    system = GymManagementSystem()
    print("✓ 系统实例创建成功")

    # 显示初始数据
    print(f"\n初始数据:")
    print(f"会员数量: {len(system.members)}")
    print(f"课程数量: {len(system.courses)}")
    print(f"预约数量: {len(system.bookings)}")

    # 测试添加会员
    print("\n测试添加会员...")
    try:
        member_id = system.add_member(
            name="测试用户",
            id_card="110101199005051234",
            phone="13800138005",
            member_type=MemberType.PREMIUM
        )
        print(f"✓ 添加会员成功，ID: {member_id}")
        print(f"会员数量现在: {len(system.members)}")
    except Exception as e:
        print(f"✗ 添加会员失败: {e}")

    # 测试统计数据
    print("\n测试统计数据...")
    try:
        stats = system.get_member_statistics()
        print(f"✓ 会员统计: 总计{stats['total_members']}人")
        print(f"  有效会员: {stats['active_members']}人")
        print(f"  过期会员: {stats['expired_members']}人")
    except Exception as e:
        print(f"✗ 统计功能失败: {e}")

    # 测试数据保存
    print("\n测试数据保存...")
    try:
        system.save_data()
        print("✓ 数据保存成功")

        # 检查文件是否存在
        if os.path.exists("gym_data.json"):
            print("✓ 数据文件创建成功")
            file_size = os.path.getsize("gym_data.json")
            print(f"  文件大小: {file_size} 字节")
        else:
            print("✗ 数据文件未创建")

    except Exception as e:
        print(f"✗ 数据保存失败: {e}")

    print("\n🎉 基本测试完成！")

except ImportError as e:
    print(f"✗ 导入失败: {e}")
    print("可能的原因:")
    print("1. 文件路径不正确")
    print("2. Python版本不兼容")
    print("3. 缺少依赖")

except Exception as e:
    print(f"✗ 系统错误: {e}")
    import traceback
    traceback.print_exc()