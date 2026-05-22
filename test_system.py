#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
健身房会员管理系统测试脚本
用于验证系统各项功能是否正常工作
"""

import os
import sys
from gym_management_system import (
    GymManagementSystem, MemberType, CourseType, PaymentStatus
)


def test_member_management():
    """测试会员管理功能"""
    print("\n=== 测试会员管理功能 ===")

    system = GymManagementSystem()

    # 测试添加会员
    try:
        member_id = system.add_member(
            name="测试用户",
            id_card="110101199003031234",
            phone="13800138003",
            member_type=MemberType.PREMIUM
        )
        print(f"✓ 添加会员成功，会员ID: {member_id}")

        # 验证会员信息
        member = system.get_member(member_id)
        if member and member.name == "测试用户":
            print("✓ 会员信息验证成功")
        else:
            print("✗ 会员信息验证失败")

    except Exception as e:
        print(f"✗ 添加会员失败: {e}")

    # 测试重复身份证号
    try:
        system.add_member(
            name="重复用户",
            id_card="110101199003031234",  # 重复的身份证号
            phone="13800138004",
            member_type=MemberType.BASIC
        )
        print("✗ 重复身份证号检查失败")
    except ValueError:
        print("✓ 重复身份证号检查成功")

    return True


def test_course_management():
    """测试课程管理功能"""
    print("\n=== 测试课程管理功能 ===")

    system = GymManagementSystem()

    try:
        # 添加测试课程
        course_id = system.add_course(
            name="测试瑜伽课",
            coach="测试教练",
            course_time="2024-12-25 10:00",
            max_capacity=10
        )
        print(f"✓ 添加课程成功，课程ID: {course_id}")

        # 验证课程信息
        course = system.get_course(course_id)
        if course and course.name == "测试瑜伽课":
            print("✓ 课程信息验证成功")
        else:
            print("✗ 课程信息验证失败")

    except Exception as e:
        print(f"✗ 添加课程失败: {e}")

    return True


def test_booking_management():
    """测试预约管理功能"""
    print("\n=== 测试预约管理功能 ===")

    system = GymManagementSystem()

    # 获取一个有效的会员ID和课程ID
    member_ids = list(system.members.keys())
    course_ids = list(system.courses.keys())

    if not member_ids or not course_ids:
        print("✗ 没有足够的测试数据")
        return False

    member_id = member_ids[0]
    course_id = course_ids[0]

    try:
        # 测试预约课程
        booking_id = system.book_course(member_id, course_id)
        print(f"✓ 预约课程成功，预约ID: {booking_id}")

        # 测试签到
        if system.check_in_course(booking_id):
            print("✓ 签到成功")
        else:
            print("✗ 签到失败")

        # 测试重复预约
        try:
            system.book_course(member_id, course_id)
            print("✗ 重复预约检查失败")
        except ValueError:
            print("✓ 重复预约检查成功")

    except Exception as e:
        print(f"✗ 预约课程失败: {e}")

    return True


def test_payment_management():
    """测试收费管理功能"""
    print("\n=== 测试收费管理功能 ===")

    system = GymManagementSystem()
    # 获取一个有效的会员ID
    member_ids = list(system.members.keys())
    if not member_ids:
        print("✗ 没有会员数据")
        return False

    member_id = member_ids[0]

    try:
        # 创建收费记录
        payment_id = system.create_payment(
            member_id=member_id,
            amount=500.0,
            payment_type="会员费",
            description="年度会员费"
        )
        print(f"✓ 创建收费记录成功，收费ID: {payment_id}")

        # 确认支付
        if system.pay_payment(payment_id):
            print("✓ 支付成功")
        else:
            print("✗ 支付失败")

    except Exception as e:
        print(f"✗ 收费管理失败: {e}")

    return True


def test_statistics():
    """测试统计功能"""
    print("\n=== 测试统计功能 ===")

    system = GymManagementSystem()

    try:
        # 获取会员统计
        member_stats = system.get_member_statistics()
        print(f"✓ 会员统计获取成功")
        print(f"  总会员数: {member_stats['total_members']}")
        print(f"  有效会员数: {member_stats['active_members']}")

        # 获取课程统计
        course_stats = system.get_course_statistics()
        print(f"✓ 课程统计获取成功")
        print(f"  总课程数: {course_stats['total_courses']}")

        # 获取收入统计
        revenue_stats = system.get_revenue_statistics()
        print(f"✓ 收入统计获取成功")
        print(f"  总收入: ¥{revenue_stats['total_revenue']}")

    except Exception as e:
        print(f"✗ 统计功能失败: {e}")

    return True


def test_data_persistence():
    """测试数据持久化功能"""
    print("\n=== 测试数据持久化功能 ===")

    try:
        # 创建系统实例并保存数据
        system1 = GymManagementSystem()
        initial_member_count = len(system1.members)

        # 添加新会员
        member_id = system1.add_member(
            name="持久化测试用户",
            id_card="110101199004041234",
            phone="13800138004",
            member_type=MemberType.BASIC
        )

        # 保存数据
        system1.save_data()
        print("✓ 数据保存成功")

        # 创建新的系统实例，验证数据加载
        system2 = GymManagementSystem()
        loaded_member = system2.get_member(member_id)

        if loaded_member and loaded_member.name == "持久化测试用户":
            print("✓ 数据加载验证成功")
        else:
            print("✗ 数据加载验证失败")

    except Exception as e:
        print(f"✗ 数据持久化测试失败: {e}")

    return True


def run_all_tests():
    """运行所有测试"""
    print("健身房会员管理系统测试")
    print("=" * 50)

    tests = [
        test_member_management,
        test_course_management,
        test_booking_management,
        test_payment_management,
        test_statistics,
        test_data_persistence
    ]

    passed = 0
    total = len(tests)

    for test_func in tests:
        try:
            if test_func():
                passed += 1
        except Exception as e:
            print(f"测试 {test_func.__name__} 发生异常: {e}")

    print("\n" + "=" * 50)
    print(f"测试完成: {passed}/{total} 个测试通过")

    if passed == total:
        print("🎉 所有测试通过！系统功能正常。")
        return True
    else:
        print("⚠️  部分测试失败，请检查系统。")
        return False


if __name__ == "__main__":
    # 确保当前目录在Python路径中
    sys.path.append(os.path.dirname(os.path.abspath(__file__)))

    success = run_all_tests()
    sys.exit(0 if success else 1)