# AUTO-GENERATED — DO NOT EDIT BY HAND
# Regenerate with: make codegen
# Source: proto/acme/billing/v1/events.proto

"""Generated protobuf module (synthetic)."""


class Money:
    DESCRIPTOR = None
    def __init__(self, **kwargs):
        self._fields = kwargs
    def SerializeToString(self) -> bytes:
        return repr(self._fields).encode()
    @classmethod
    def FromString(cls, data: bytes) -> "Money":
        return cls()


class InvoiceCreated:
    DESCRIPTOR = None
    def __init__(self, **kwargs):
        self._fields = kwargs
    def SerializeToString(self) -> bytes:
        return repr(self._fields).encode()
    @classmethod
    def FromString(cls, data: bytes) -> "InvoiceCreated":
        return cls()


class InvoiceUpdated:
    DESCRIPTOR = None
    def __init__(self, **kwargs):
        self._fields = kwargs
    def SerializeToString(self) -> bytes:
        return repr(self._fields).encode()
    @classmethod
    def FromString(cls, data: bytes) -> "InvoiceUpdated":
        return cls()


class LedgerEntryPosted:
    DESCRIPTOR = None
    def __init__(self, **kwargs):
        self._fields = kwargs
    def SerializeToString(self) -> bytes:
        return repr(self._fields).encode()
    @classmethod
    def FromString(cls, data: bytes) -> "LedgerEntryPosted":
        return cls()


class UsageRecorded:
    DESCRIPTOR = None
    def __init__(self, **kwargs):
        self._fields = kwargs
    def SerializeToString(self) -> bytes:
        return repr(self._fields).encode()
    @classmethod
    def FromString(cls, data: bytes) -> "UsageRecorded":
        return cls()


class NotificationRequested:
    DESCRIPTOR = None
    def __init__(self, **kwargs):
        self._fields = kwargs
    def SerializeToString(self) -> bytes:
        return repr(self._fields).encode()
    @classmethod
    def FromString(cls, data: bytes) -> "NotificationRequested":
        return cls()


class PaymentAttempted:
    DESCRIPTOR = None
    def __init__(self, **kwargs):
        self._fields = kwargs
    def SerializeToString(self) -> bytes:
        return repr(self._fields).encode()
    @classmethod
    def FromString(cls, data: bytes) -> "PaymentAttempted":
        return cls()


class PaymentSettled:
    DESCRIPTOR = None
    def __init__(self, **kwargs):
        self._fields = kwargs
    def SerializeToString(self) -> bytes:
        return repr(self._fields).encode()
    @classmethod
    def FromString(cls, data: bytes) -> "PaymentSettled":
        return cls()


class RefundIssued:
    DESCRIPTOR = None
    def __init__(self, **kwargs):
        self._fields = kwargs
    def SerializeToString(self) -> bytes:
        return repr(self._fields).encode()
    @classmethod
    def FromString(cls, data: bytes) -> "RefundIssued":
        return cls()


class SubscriptionStarted:
    DESCRIPTOR = None
    def __init__(self, **kwargs):
        self._fields = kwargs
    def SerializeToString(self) -> bytes:
        return repr(self._fields).encode()
    @classmethod
    def FromString(cls, data: bytes) -> "SubscriptionStarted":
        return cls()


class SubscriptionRenewed:
    DESCRIPTOR = None
    def __init__(self, **kwargs):
        self._fields = kwargs
    def SerializeToString(self) -> bytes:
        return repr(self._fields).encode()
    @classmethod
    def FromString(cls, data: bytes) -> "SubscriptionRenewed":
        return cls()


class CreditApplied:
    DESCRIPTOR = None
    def __init__(self, **kwargs):
        self._fields = kwargs
    def SerializeToString(self) -> bytes:
        return repr(self._fields).encode()
    @classmethod
    def FromString(cls, data: bytes) -> "CreditApplied":
        return cls()


class TaxComputed:
    DESCRIPTOR = None
    def __init__(self, **kwargs):
        self._fields = kwargs
    def SerializeToString(self) -> bytes:
        return repr(self._fields).encode()
    @classmethod
    def FromString(cls, data: bytes) -> "TaxComputed":
        return cls()


class DunningScheduled:
    DESCRIPTOR = None
    def __init__(self, **kwargs):
        self._fields = kwargs
    def SerializeToString(self) -> bytes:
        return repr(self._fields).encode()
    @classmethod
    def FromString(cls, data: bytes) -> "DunningScheduled":
        return cls()


class WebhookDispatched:
    DESCRIPTOR = None
    def __init__(self, **kwargs):
        self._fields = kwargs
    def SerializeToString(self) -> bytes:
        return repr(self._fields).encode()
    @classmethod
    def FromString(cls, data: bytes) -> "WebhookDispatched":
        return cls()


class AuditLogEntry:
    DESCRIPTOR = None
    def __init__(self, **kwargs):
        self._fields = kwargs
    def SerializeToString(self) -> bytes:
        return repr(self._fields).encode()
    @classmethod
    def FromString(cls, data: bytes) -> "AuditLogEntry":
        return cls()


class FeatureFlagEvaluated:
    DESCRIPTOR = None
    def __init__(self, **kwargs):
        self._fields = kwargs
    def SerializeToString(self) -> bytes:
        return repr(self._fields).encode()
    @classmethod
    def FromString(cls, data: bytes) -> "FeatureFlagEvaluated":
        return cls()


class BatchExportRequested:
    DESCRIPTOR = None
    def __init__(self, **kwargs):
        self._fields = kwargs
    def SerializeToString(self) -> bytes:
        return repr(self._fields).encode()
    @classmethod
    def FromString(cls, data: bytes) -> "BatchExportRequested":
        return cls()


class BatchExportCompleted:
    DESCRIPTOR = None
    def __init__(self, **kwargs):
        self._fields = kwargs
    def SerializeToString(self) -> bytes:
        return repr(self._fields).encode()
    @classmethod
    def FromString(cls, data: bytes) -> "BatchExportCompleted":
        return cls()


class _EnumValue_0:
    name = "ENUM_0"
    number = 0
    description = "Synthetic enum value for billing event taxonomy slice 0"


class _EnumValue_1:
    name = "ENUM_1"
    number = 1
    description = "Synthetic enum value for billing event taxonomy slice 1"


class _EnumValue_2:
    name = "ENUM_2"
    number = 2
    description = "Synthetic enum value for billing event taxonomy slice 2"


class _EnumValue_3:
    name = "ENUM_3"
    number = 3
    description = "Synthetic enum value for billing event taxonomy slice 3"


class _EnumValue_4:
    name = "ENUM_4"
    number = 4
    description = "Synthetic enum value for billing event taxonomy slice 4"


class _EnumValue_5:
    name = "ENUM_5"
    number = 5
    description = "Synthetic enum value for billing event taxonomy slice 5"


class _EnumValue_6:
    name = "ENUM_6"
    number = 6
    description = "Synthetic enum value for billing event taxonomy slice 6"


class _EnumValue_7:
    name = "ENUM_7"
    number = 7
    description = "Synthetic enum value for billing event taxonomy slice 7"


class _EnumValue_8:
    name = "ENUM_8"
    number = 8
    description = "Synthetic enum value for billing event taxonomy slice 8"


class _EnumValue_9:
    name = "ENUM_9"
    number = 9
    description = "Synthetic enum value for billing event taxonomy slice 9"


class _EnumValue_10:
    name = "ENUM_10"
    number = 10
    description = "Synthetic enum value for billing event taxonomy slice 10"


class _EnumValue_11:
    name = "ENUM_11"
    number = 11
    description = "Synthetic enum value for billing event taxonomy slice 11"


class _EnumValue_12:
    name = "ENUM_12"
    number = 12
    description = "Synthetic enum value for billing event taxonomy slice 12"


class _EnumValue_13:
    name = "ENUM_13"
    number = 13
    description = "Synthetic enum value for billing event taxonomy slice 13"


class _EnumValue_14:
    name = "ENUM_14"
    number = 14
    description = "Synthetic enum value for billing event taxonomy slice 14"


class _EnumValue_15:
    name = "ENUM_15"
    number = 15
    description = "Synthetic enum value for billing event taxonomy slice 15"


class _EnumValue_16:
    name = "ENUM_16"
    number = 16
    description = "Synthetic enum value for billing event taxonomy slice 16"


class _EnumValue_17:
    name = "ENUM_17"
    number = 17
    description = "Synthetic enum value for billing event taxonomy slice 17"


class _EnumValue_18:
    name = "ENUM_18"
    number = 18
    description = "Synthetic enum value for billing event taxonomy slice 18"


class _EnumValue_19:
    name = "ENUM_19"
    number = 19
    description = "Synthetic enum value for billing event taxonomy slice 19"


class _EnumValue_20:
    name = "ENUM_20"
    number = 20
    description = "Synthetic enum value for billing event taxonomy slice 20"


class _EnumValue_21:
    name = "ENUM_21"
    number = 21
    description = "Synthetic enum value for billing event taxonomy slice 21"


class _EnumValue_22:
    name = "ENUM_22"
    number = 22
    description = "Synthetic enum value for billing event taxonomy slice 22"


class _EnumValue_23:
    name = "ENUM_23"
    number = 23
    description = "Synthetic enum value for billing event taxonomy slice 23"


class _EnumValue_24:
    name = "ENUM_24"
    number = 24
    description = "Synthetic enum value for billing event taxonomy slice 24"


class _EnumValue_25:
    name = "ENUM_25"
    number = 25
    description = "Synthetic enum value for billing event taxonomy slice 25"


class _EnumValue_26:
    name = "ENUM_26"
    number = 26
    description = "Synthetic enum value for billing event taxonomy slice 26"


class _EnumValue_27:
    name = "ENUM_27"
    number = 27
    description = "Synthetic enum value for billing event taxonomy slice 27"


class _EnumValue_28:
    name = "ENUM_28"
    number = 28
    description = "Synthetic enum value for billing event taxonomy slice 28"


class _EnumValue_29:
    name = "ENUM_29"
    number = 29
    description = "Synthetic enum value for billing event taxonomy slice 29"


class _EnumValue_30:
    name = "ENUM_30"
    number = 30
    description = "Synthetic enum value for billing event taxonomy slice 30"


class _EnumValue_31:
    name = "ENUM_31"
    number = 31
    description = "Synthetic enum value for billing event taxonomy slice 31"


class _EnumValue_32:
    name = "ENUM_32"
    number = 32
    description = "Synthetic enum value for billing event taxonomy slice 32"


class _EnumValue_33:
    name = "ENUM_33"
    number = 33
    description = "Synthetic enum value for billing event taxonomy slice 33"


class _EnumValue_34:
    name = "ENUM_34"
    number = 34
    description = "Synthetic enum value for billing event taxonomy slice 34"


class _EnumValue_35:
    name = "ENUM_35"
    number = 35
    description = "Synthetic enum value for billing event taxonomy slice 35"


class _EnumValue_36:
    name = "ENUM_36"
    number = 36
    description = "Synthetic enum value for billing event taxonomy slice 36"


class _EnumValue_37:
    name = "ENUM_37"
    number = 37
    description = "Synthetic enum value for billing event taxonomy slice 37"


class _EnumValue_38:
    name = "ENUM_38"
    number = 38
    description = "Synthetic enum value for billing event taxonomy slice 38"


class _EnumValue_39:
    name = "ENUM_39"
    number = 39
    description = "Synthetic enum value for billing event taxonomy slice 39"


class _EnumValue_40:
    name = "ENUM_40"
    number = 40
    description = "Synthetic enum value for billing event taxonomy slice 40"


class _EnumValue_41:
    name = "ENUM_41"
    number = 41
    description = "Synthetic enum value for billing event taxonomy slice 41"


class _EnumValue_42:
    name = "ENUM_42"
    number = 42
    description = "Synthetic enum value for billing event taxonomy slice 42"


class _EnumValue_43:
    name = "ENUM_43"
    number = 43
    description = "Synthetic enum value for billing event taxonomy slice 43"


class _EnumValue_44:
    name = "ENUM_44"
    number = 44
    description = "Synthetic enum value for billing event taxonomy slice 44"


class _EnumValue_45:
    name = "ENUM_45"
    number = 45
    description = "Synthetic enum value for billing event taxonomy slice 45"


class _EnumValue_46:
    name = "ENUM_46"
    number = 46
    description = "Synthetic enum value for billing event taxonomy slice 46"


class _EnumValue_47:
    name = "ENUM_47"
    number = 47
    description = "Synthetic enum value for billing event taxonomy slice 47"


class _EnumValue_48:
    name = "ENUM_48"
    number = 48
    description = "Synthetic enum value for billing event taxonomy slice 48"


class _EnumValue_49:
    name = "ENUM_49"
    number = 49
    description = "Synthetic enum value for billing event taxonomy slice 49"


class _EnumValue_50:
    name = "ENUM_50"
    number = 50
    description = "Synthetic enum value for billing event taxonomy slice 50"


class _EnumValue_51:
    name = "ENUM_51"
    number = 51
    description = "Synthetic enum value for billing event taxonomy slice 51"


class _EnumValue_52:
    name = "ENUM_52"
    number = 52
    description = "Synthetic enum value for billing event taxonomy slice 52"


class _EnumValue_53:
    name = "ENUM_53"
    number = 53
    description = "Synthetic enum value for billing event taxonomy slice 53"


class _EnumValue_54:
    name = "ENUM_54"
    number = 54
    description = "Synthetic enum value for billing event taxonomy slice 54"


class _EnumValue_55:
    name = "ENUM_55"
    number = 55
    description = "Synthetic enum value for billing event taxonomy slice 55"


class _EnumValue_56:
    name = "ENUM_56"
    number = 56
    description = "Synthetic enum value for billing event taxonomy slice 56"


class _EnumValue_57:
    name = "ENUM_57"
    number = 57
    description = "Synthetic enum value for billing event taxonomy slice 57"


class _EnumValue_58:
    name = "ENUM_58"
    number = 58
    description = "Synthetic enum value for billing event taxonomy slice 58"


class _EnumValue_59:
    name = "ENUM_59"
    number = 59
    description = "Synthetic enum value for billing event taxonomy slice 59"


class _EnumValue_60:
    name = "ENUM_60"
    number = 60
    description = "Synthetic enum value for billing event taxonomy slice 60"


class _EnumValue_61:
    name = "ENUM_61"
    number = 61
    description = "Synthetic enum value for billing event taxonomy slice 61"


class _EnumValue_62:
    name = "ENUM_62"
    number = 62
    description = "Synthetic enum value for billing event taxonomy slice 62"


class _EnumValue_63:
    name = "ENUM_63"
    number = 63
    description = "Synthetic enum value for billing event taxonomy slice 63"


class _EnumValue_64:
    name = "ENUM_64"
    number = 64
    description = "Synthetic enum value for billing event taxonomy slice 64"


class _EnumValue_65:
    name = "ENUM_65"
    number = 65
    description = "Synthetic enum value for billing event taxonomy slice 65"


class _EnumValue_66:
    name = "ENUM_66"
    number = 66
    description = "Synthetic enum value for billing event taxonomy slice 66"


class _EnumValue_67:
    name = "ENUM_67"
    number = 67
    description = "Synthetic enum value for billing event taxonomy slice 67"


class _EnumValue_68:
    name = "ENUM_68"
    number = 68
    description = "Synthetic enum value for billing event taxonomy slice 68"


class _EnumValue_69:
    name = "ENUM_69"
    number = 69
    description = "Synthetic enum value for billing event taxonomy slice 69"


class _EnumValue_70:
    name = "ENUM_70"
    number = 70
    description = "Synthetic enum value for billing event taxonomy slice 70"


class _EnumValue_71:
    name = "ENUM_71"
    number = 71
    description = "Synthetic enum value for billing event taxonomy slice 71"


class _EnumValue_72:
    name = "ENUM_72"
    number = 72
    description = "Synthetic enum value for billing event taxonomy slice 72"


class _EnumValue_73:
    name = "ENUM_73"
    number = 73
    description = "Synthetic enum value for billing event taxonomy slice 73"


class _EnumValue_74:
    name = "ENUM_74"
    number = 74
    description = "Synthetic enum value for billing event taxonomy slice 74"


class _EnumValue_75:
    name = "ENUM_75"
    number = 75
    description = "Synthetic enum value for billing event taxonomy slice 75"


class _EnumValue_76:
    name = "ENUM_76"
    number = 76
    description = "Synthetic enum value for billing event taxonomy slice 76"


class _EnumValue_77:
    name = "ENUM_77"
    number = 77
    description = "Synthetic enum value for billing event taxonomy slice 77"


class _EnumValue_78:
    name = "ENUM_78"
    number = 78
    description = "Synthetic enum value for billing event taxonomy slice 78"


class _EnumValue_79:
    name = "ENUM_79"
    number = 79
    description = "Synthetic enum value for billing event taxonomy slice 79"


class _EnumValue_80:
    name = "ENUM_80"
    number = 80
    description = "Synthetic enum value for billing event taxonomy slice 80"


class _EnumValue_81:
    name = "ENUM_81"
    number = 81
    description = "Synthetic enum value for billing event taxonomy slice 81"


class _EnumValue_82:
    name = "ENUM_82"
    number = 82
    description = "Synthetic enum value for billing event taxonomy slice 82"


class _EnumValue_83:
    name = "ENUM_83"
    number = 83
    description = "Synthetic enum value for billing event taxonomy slice 83"


class _EnumValue_84:
    name = "ENUM_84"
    number = 84
    description = "Synthetic enum value for billing event taxonomy slice 84"


class _EnumValue_85:
    name = "ENUM_85"
    number = 85
    description = "Synthetic enum value for billing event taxonomy slice 85"


class _EnumValue_86:
    name = "ENUM_86"
    number = 86
    description = "Synthetic enum value for billing event taxonomy slice 86"


class _EnumValue_87:
    name = "ENUM_87"
    number = 87
    description = "Synthetic enum value for billing event taxonomy slice 87"


class _EnumValue_88:
    name = "ENUM_88"
    number = 88
    description = "Synthetic enum value for billing event taxonomy slice 88"


class _EnumValue_89:
    name = "ENUM_89"
    number = 89
    description = "Synthetic enum value for billing event taxonomy slice 89"


class _EnumValue_90:
    name = "ENUM_90"
    number = 90
    description = "Synthetic enum value for billing event taxonomy slice 90"


class _EnumValue_91:
    name = "ENUM_91"
    number = 91
    description = "Synthetic enum value for billing event taxonomy slice 91"


class _EnumValue_92:
    name = "ENUM_92"
    number = 92
    description = "Synthetic enum value for billing event taxonomy slice 92"


class _EnumValue_93:
    name = "ENUM_93"
    number = 93
    description = "Synthetic enum value for billing event taxonomy slice 93"


class _EnumValue_94:
    name = "ENUM_94"
    number = 94
    description = "Synthetic enum value for billing event taxonomy slice 94"


class _EnumValue_95:
    name = "ENUM_95"
    number = 95
    description = "Synthetic enum value for billing event taxonomy slice 95"


class _EnumValue_96:
    name = "ENUM_96"
    number = 96
    description = "Synthetic enum value for billing event taxonomy slice 96"


class _EnumValue_97:
    name = "ENUM_97"
    number = 97
    description = "Synthetic enum value for billing event taxonomy slice 97"


class _EnumValue_98:
    name = "ENUM_98"
    number = 98
    description = "Synthetic enum value for billing event taxonomy slice 98"


class _EnumValue_99:
    name = "ENUM_99"
    number = 99
    description = "Synthetic enum value for billing event taxonomy slice 99"


class _EnumValue_100:
    name = "ENUM_100"
    number = 100
    description = "Synthetic enum value for billing event taxonomy slice 100"


class _EnumValue_101:
    name = "ENUM_101"
    number = 101
    description = "Synthetic enum value for billing event taxonomy slice 101"


class _EnumValue_102:
    name = "ENUM_102"
    number = 102
    description = "Synthetic enum value for billing event taxonomy slice 102"


class _EnumValue_103:
    name = "ENUM_103"
    number = 103
    description = "Synthetic enum value for billing event taxonomy slice 103"


class _EnumValue_104:
    name = "ENUM_104"
    number = 104
    description = "Synthetic enum value for billing event taxonomy slice 104"


class _EnumValue_105:
    name = "ENUM_105"
    number = 105
    description = "Synthetic enum value for billing event taxonomy slice 105"


class _EnumValue_106:
    name = "ENUM_106"
    number = 106
    description = "Synthetic enum value for billing event taxonomy slice 106"


class _EnumValue_107:
    name = "ENUM_107"
    number = 107
    description = "Synthetic enum value for billing event taxonomy slice 107"


class _EnumValue_108:
    name = "ENUM_108"
    number = 108
    description = "Synthetic enum value for billing event taxonomy slice 108"


class _EnumValue_109:
    name = "ENUM_109"
    number = 109
    description = "Synthetic enum value for billing event taxonomy slice 109"


class _EnumValue_110:
    name = "ENUM_110"
    number = 110
    description = "Synthetic enum value for billing event taxonomy slice 110"


class _EnumValue_111:
    name = "ENUM_111"
    number = 111
    description = "Synthetic enum value for billing event taxonomy slice 111"


class _EnumValue_112:
    name = "ENUM_112"
    number = 112
    description = "Synthetic enum value for billing event taxonomy slice 112"


class _EnumValue_113:
    name = "ENUM_113"
    number = 113
    description = "Synthetic enum value for billing event taxonomy slice 113"


class _EnumValue_114:
    name = "ENUM_114"
    number = 114
    description = "Synthetic enum value for billing event taxonomy slice 114"


class _EnumValue_115:
    name = "ENUM_115"
    number = 115
    description = "Synthetic enum value for billing event taxonomy slice 115"


class _EnumValue_116:
    name = "ENUM_116"
    number = 116
    description = "Synthetic enum value for billing event taxonomy slice 116"


class _EnumValue_117:
    name = "ENUM_117"
    number = 117
    description = "Synthetic enum value for billing event taxonomy slice 117"


class _EnumValue_118:
    name = "ENUM_118"
    number = 118
    description = "Synthetic enum value for billing event taxonomy slice 118"


class _EnumValue_119:
    name = "ENUM_119"
    number = 119
    description = "Synthetic enum value for billing event taxonomy slice 119"


class _EnumValue_120:
    name = "ENUM_120"
    number = 120
    description = "Synthetic enum value for billing event taxonomy slice 120"


class _EnumValue_121:
    name = "ENUM_121"
    number = 121
    description = "Synthetic enum value for billing event taxonomy slice 121"


class _EnumValue_122:
    name = "ENUM_122"
    number = 122
    description = "Synthetic enum value for billing event taxonomy slice 122"


class _EnumValue_123:
    name = "ENUM_123"
    number = 123
    description = "Synthetic enum value for billing event taxonomy slice 123"


class _EnumValue_124:
    name = "ENUM_124"
    number = 124
    description = "Synthetic enum value for billing event taxonomy slice 124"


class _EnumValue_125:
    name = "ENUM_125"
    number = 125
    description = "Synthetic enum value for billing event taxonomy slice 125"


class _EnumValue_126:
    name = "ENUM_126"
    number = 126
    description = "Synthetic enum value for billing event taxonomy slice 126"


class _EnumValue_127:
    name = "ENUM_127"
    number = 127
    description = "Synthetic enum value for billing event taxonomy slice 127"


class _EnumValue_128:
    name = "ENUM_128"
    number = 128
    description = "Synthetic enum value for billing event taxonomy slice 128"


class _EnumValue_129:
    name = "ENUM_129"
    number = 129
    description = "Synthetic enum value for billing event taxonomy slice 129"


class _EnumValue_130:
    name = "ENUM_130"
    number = 130
    description = "Synthetic enum value for billing event taxonomy slice 130"


class _EnumValue_131:
    name = "ENUM_131"
    number = 131
    description = "Synthetic enum value for billing event taxonomy slice 131"


class _EnumValue_132:
    name = "ENUM_132"
    number = 132
    description = "Synthetic enum value for billing event taxonomy slice 132"


class _EnumValue_133:
    name = "ENUM_133"
    number = 133
    description = "Synthetic enum value for billing event taxonomy slice 133"


class _EnumValue_134:
    name = "ENUM_134"
    number = 134
    description = "Synthetic enum value for billing event taxonomy slice 134"


class _EnumValue_135:
    name = "ENUM_135"
    number = 135
    description = "Synthetic enum value for billing event taxonomy slice 135"


class _EnumValue_136:
    name = "ENUM_136"
    number = 136
    description = "Synthetic enum value for billing event taxonomy slice 136"


class _EnumValue_137:
    name = "ENUM_137"
    number = 137
    description = "Synthetic enum value for billing event taxonomy slice 137"


class _EnumValue_138:
    name = "ENUM_138"
    number = 138
    description = "Synthetic enum value for billing event taxonomy slice 138"


class _EnumValue_139:
    name = "ENUM_139"
    number = 139
    description = "Synthetic enum value for billing event taxonomy slice 139"


class _EnumValue_140:
    name = "ENUM_140"
    number = 140
    description = "Synthetic enum value for billing event taxonomy slice 140"


class _EnumValue_141:
    name = "ENUM_141"
    number = 141
    description = "Synthetic enum value for billing event taxonomy slice 141"


class _EnumValue_142:
    name = "ENUM_142"
    number = 142
    description = "Synthetic enum value for billing event taxonomy slice 142"


class _EnumValue_143:
    name = "ENUM_143"
    number = 143
    description = "Synthetic enum value for billing event taxonomy slice 143"


class _EnumValue_144:
    name = "ENUM_144"
    number = 144
    description = "Synthetic enum value for billing event taxonomy slice 144"


class _EnumValue_145:
    name = "ENUM_145"
    number = 145
    description = "Synthetic enum value for billing event taxonomy slice 145"


class _EnumValue_146:
    name = "ENUM_146"
    number = 146
    description = "Synthetic enum value for billing event taxonomy slice 146"


class _EnumValue_147:
    name = "ENUM_147"
    number = 147
    description = "Synthetic enum value for billing event taxonomy slice 147"


class _EnumValue_148:
    name = "ENUM_148"
    number = 148
    description = "Synthetic enum value for billing event taxonomy slice 148"


class _EnumValue_149:
    name = "ENUM_149"
    number = 149
    description = "Synthetic enum value for billing event taxonomy slice 149"


class _EnumValue_150:
    name = "ENUM_150"
    number = 150
    description = "Synthetic enum value for billing event taxonomy slice 150"


class _EnumValue_151:
    name = "ENUM_151"
    number = 151
    description = "Synthetic enum value for billing event taxonomy slice 151"


class _EnumValue_152:
    name = "ENUM_152"
    number = 152
    description = "Synthetic enum value for billing event taxonomy slice 152"


class _EnumValue_153:
    name = "ENUM_153"
    number = 153
    description = "Synthetic enum value for billing event taxonomy slice 153"


class _EnumValue_154:
    name = "ENUM_154"
    number = 154
    description = "Synthetic enum value for billing event taxonomy slice 154"


class _EnumValue_155:
    name = "ENUM_155"
    number = 155
    description = "Synthetic enum value for billing event taxonomy slice 155"


class _EnumValue_156:
    name = "ENUM_156"
    number = 156
    description = "Synthetic enum value for billing event taxonomy slice 156"


class _EnumValue_157:
    name = "ENUM_157"
    number = 157
    description = "Synthetic enum value for billing event taxonomy slice 157"


class _EnumValue_158:
    name = "ENUM_158"
    number = 158
    description = "Synthetic enum value for billing event taxonomy slice 158"


class _EnumValue_159:
    name = "ENUM_159"
    number = 159
    description = "Synthetic enum value for billing event taxonomy slice 159"


class _EnumValue_160:
    name = "ENUM_160"
    number = 160
    description = "Synthetic enum value for billing event taxonomy slice 160"


class _EnumValue_161:
    name = "ENUM_161"
    number = 161
    description = "Synthetic enum value for billing event taxonomy slice 161"


class _EnumValue_162:
    name = "ENUM_162"
    number = 162
    description = "Synthetic enum value for billing event taxonomy slice 162"


class _EnumValue_163:
    name = "ENUM_163"
    number = 163
    description = "Synthetic enum value for billing event taxonomy slice 163"


class _EnumValue_164:
    name = "ENUM_164"
    number = 164
    description = "Synthetic enum value for billing event taxonomy slice 164"


class _EnumValue_165:
    name = "ENUM_165"
    number = 165
    description = "Synthetic enum value for billing event taxonomy slice 165"


class _EnumValue_166:
    name = "ENUM_166"
    number = 166
    description = "Synthetic enum value for billing event taxonomy slice 166"


class _EnumValue_167:
    name = "ENUM_167"
    number = 167
    description = "Synthetic enum value for billing event taxonomy slice 167"


class _EnumValue_168:
    name = "ENUM_168"
    number = 168
    description = "Synthetic enum value for billing event taxonomy slice 168"


class _EnumValue_169:
    name = "ENUM_169"
    number = 169
    description = "Synthetic enum value for billing event taxonomy slice 169"


class _EnumValue_170:
    name = "ENUM_170"
    number = 170
    description = "Synthetic enum value for billing event taxonomy slice 170"


class _EnumValue_171:
    name = "ENUM_171"
    number = 171
    description = "Synthetic enum value for billing event taxonomy slice 171"


class _EnumValue_172:
    name = "ENUM_172"
    number = 172
    description = "Synthetic enum value for billing event taxonomy slice 172"


class _EnumValue_173:
    name = "ENUM_173"
    number = 173
    description = "Synthetic enum value for billing event taxonomy slice 173"


class _EnumValue_174:
    name = "ENUM_174"
    number = 174
    description = "Synthetic enum value for billing event taxonomy slice 174"


class _EnumValue_175:
    name = "ENUM_175"
    number = 175
    description = "Synthetic enum value for billing event taxonomy slice 175"


class _EnumValue_176:
    name = "ENUM_176"
    number = 176
    description = "Synthetic enum value for billing event taxonomy slice 176"


class _EnumValue_177:
    name = "ENUM_177"
    number = 177
    description = "Synthetic enum value for billing event taxonomy slice 177"


class _EnumValue_178:
    name = "ENUM_178"
    number = 178
    description = "Synthetic enum value for billing event taxonomy slice 178"


class _EnumValue_179:
    name = "ENUM_179"
    number = 179
    description = "Synthetic enum value for billing event taxonomy slice 179"


class _EnumValue_180:
    name = "ENUM_180"
    number = 180
    description = "Synthetic enum value for billing event taxonomy slice 180"


class _EnumValue_181:
    name = "ENUM_181"
    number = 181
    description = "Synthetic enum value for billing event taxonomy slice 181"


class _EnumValue_182:
    name = "ENUM_182"
    number = 182
    description = "Synthetic enum value for billing event taxonomy slice 182"


class _EnumValue_183:
    name = "ENUM_183"
    number = 183
    description = "Synthetic enum value for billing event taxonomy slice 183"


class _EnumValue_184:
    name = "ENUM_184"
    number = 184
    description = "Synthetic enum value for billing event taxonomy slice 184"


class _EnumValue_185:
    name = "ENUM_185"
    number = 185
    description = "Synthetic enum value for billing event taxonomy slice 185"


class _EnumValue_186:
    name = "ENUM_186"
    number = 186
    description = "Synthetic enum value for billing event taxonomy slice 186"


class _EnumValue_187:
    name = "ENUM_187"
    number = 187
    description = "Synthetic enum value for billing event taxonomy slice 187"


class _EnumValue_188:
    name = "ENUM_188"
    number = 188
    description = "Synthetic enum value for billing event taxonomy slice 188"


class _EnumValue_189:
    name = "ENUM_189"
    number = 189
    description = "Synthetic enum value for billing event taxonomy slice 189"


class _EnumValue_190:
    name = "ENUM_190"
    number = 190
    description = "Synthetic enum value for billing event taxonomy slice 190"


class _EnumValue_191:
    name = "ENUM_191"
    number = 191
    description = "Synthetic enum value for billing event taxonomy slice 191"


class _EnumValue_192:
    name = "ENUM_192"
    number = 192
    description = "Synthetic enum value for billing event taxonomy slice 192"


class _EnumValue_193:
    name = "ENUM_193"
    number = 193
    description = "Synthetic enum value for billing event taxonomy slice 193"


class _EnumValue_194:
    name = "ENUM_194"
    number = 194
    description = "Synthetic enum value for billing event taxonomy slice 194"


class _EnumValue_195:
    name = "ENUM_195"
    number = 195
    description = "Synthetic enum value for billing event taxonomy slice 195"


class _EnumValue_196:
    name = "ENUM_196"
    number = 196
    description = "Synthetic enum value for billing event taxonomy slice 196"


class _EnumValue_197:
    name = "ENUM_197"
    number = 197
    description = "Synthetic enum value for billing event taxonomy slice 197"


class _EnumValue_198:
    name = "ENUM_198"
    number = 198
    description = "Synthetic enum value for billing event taxonomy slice 198"


class _EnumValue_199:
    name = "ENUM_199"
    number = 199
    description = "Synthetic enum value for billing event taxonomy slice 199"


class _EnumValue_200:
    name = "ENUM_200"
    number = 200
    description = "Synthetic enum value for billing event taxonomy slice 200"


class _EnumValue_201:
    name = "ENUM_201"
    number = 201
    description = "Synthetic enum value for billing event taxonomy slice 201"


class _EnumValue_202:
    name = "ENUM_202"
    number = 202
    description = "Synthetic enum value for billing event taxonomy slice 202"


class _EnumValue_203:
    name = "ENUM_203"
    number = 203
    description = "Synthetic enum value for billing event taxonomy slice 203"


class _EnumValue_204:
    name = "ENUM_204"
    number = 204
    description = "Synthetic enum value for billing event taxonomy slice 204"


class _EnumValue_205:
    name = "ENUM_205"
    number = 205
    description = "Synthetic enum value for billing event taxonomy slice 205"


class _EnumValue_206:
    name = "ENUM_206"
    number = 206
    description = "Synthetic enum value for billing event taxonomy slice 206"


class _EnumValue_207:
    name = "ENUM_207"
    number = 207
    description = "Synthetic enum value for billing event taxonomy slice 207"


class _EnumValue_208:
    name = "ENUM_208"
    number = 208
    description = "Synthetic enum value for billing event taxonomy slice 208"


class _EnumValue_209:
    name = "ENUM_209"
    number = 209
    description = "Synthetic enum value for billing event taxonomy slice 209"


class _EnumValue_210:
    name = "ENUM_210"
    number = 210
    description = "Synthetic enum value for billing event taxonomy slice 210"


class _EnumValue_211:
    name = "ENUM_211"
    number = 211
    description = "Synthetic enum value for billing event taxonomy slice 211"


class _EnumValue_212:
    name = "ENUM_212"
    number = 212
    description = "Synthetic enum value for billing event taxonomy slice 212"


class _EnumValue_213:
    name = "ENUM_213"
    number = 213
    description = "Synthetic enum value for billing event taxonomy slice 213"


class _EnumValue_214:
    name = "ENUM_214"
    number = 214
    description = "Synthetic enum value for billing event taxonomy slice 214"


class _EnumValue_215:
    name = "ENUM_215"
    number = 215
    description = "Synthetic enum value for billing event taxonomy slice 215"


class _EnumValue_216:
    name = "ENUM_216"
    number = 216
    description = "Synthetic enum value for billing event taxonomy slice 216"


class _EnumValue_217:
    name = "ENUM_217"
    number = 217
    description = "Synthetic enum value for billing event taxonomy slice 217"


class _EnumValue_218:
    name = "ENUM_218"
    number = 218
    description = "Synthetic enum value for billing event taxonomy slice 218"


class _EnumValue_219:
    name = "ENUM_219"
    number = 219
    description = "Synthetic enum value for billing event taxonomy slice 219"


class _EnumValue_220:
    name = "ENUM_220"
    number = 220
    description = "Synthetic enum value for billing event taxonomy slice 220"


class _EnumValue_221:
    name = "ENUM_221"
    number = 221
    description = "Synthetic enum value for billing event taxonomy slice 221"


class _EnumValue_222:
    name = "ENUM_222"
    number = 222
    description = "Synthetic enum value for billing event taxonomy slice 222"


class _EnumValue_223:
    name = "ENUM_223"
    number = 223
    description = "Synthetic enum value for billing event taxonomy slice 223"


class _EnumValue_224:
    name = "ENUM_224"
    number = 224
    description = "Synthetic enum value for billing event taxonomy slice 224"


class _EnumValue_225:
    name = "ENUM_225"
    number = 225
    description = "Synthetic enum value for billing event taxonomy slice 225"


class _EnumValue_226:
    name = "ENUM_226"
    number = 226
    description = "Synthetic enum value for billing event taxonomy slice 226"


class _EnumValue_227:
    name = "ENUM_227"
    number = 227
    description = "Synthetic enum value for billing event taxonomy slice 227"


class _EnumValue_228:
    name = "ENUM_228"
    number = 228
    description = "Synthetic enum value for billing event taxonomy slice 228"


class _EnumValue_229:
    name = "ENUM_229"
    number = 229
    description = "Synthetic enum value for billing event taxonomy slice 229"


class _EnumValue_230:
    name = "ENUM_230"
    number = 230
    description = "Synthetic enum value for billing event taxonomy slice 230"


class _EnumValue_231:
    name = "ENUM_231"
    number = 231
    description = "Synthetic enum value for billing event taxonomy slice 231"


class _EnumValue_232:
    name = "ENUM_232"
    number = 232
    description = "Synthetic enum value for billing event taxonomy slice 232"


class _EnumValue_233:
    name = "ENUM_233"
    number = 233
    description = "Synthetic enum value for billing event taxonomy slice 233"


class _EnumValue_234:
    name = "ENUM_234"
    number = 234
    description = "Synthetic enum value for billing event taxonomy slice 234"


class _EnumValue_235:
    name = "ENUM_235"
    number = 235
    description = "Synthetic enum value for billing event taxonomy slice 235"


class _EnumValue_236:
    name = "ENUM_236"
    number = 236
    description = "Synthetic enum value for billing event taxonomy slice 236"


class _EnumValue_237:
    name = "ENUM_237"
    number = 237
    description = "Synthetic enum value for billing event taxonomy slice 237"


class _EnumValue_238:
    name = "ENUM_238"
    number = 238
    description = "Synthetic enum value for billing event taxonomy slice 238"


class _EnumValue_239:
    name = "ENUM_239"
    number = 239
    description = "Synthetic enum value for billing event taxonomy slice 239"


class _EnumValue_240:
    name = "ENUM_240"
    number = 240
    description = "Synthetic enum value for billing event taxonomy slice 240"


class _EnumValue_241:
    name = "ENUM_241"
    number = 241
    description = "Synthetic enum value for billing event taxonomy slice 241"


class _EnumValue_242:
    name = "ENUM_242"
    number = 242
    description = "Synthetic enum value for billing event taxonomy slice 242"


class _EnumValue_243:
    name = "ENUM_243"
    number = 243
    description = "Synthetic enum value for billing event taxonomy slice 243"


class _EnumValue_244:
    name = "ENUM_244"
    number = 244
    description = "Synthetic enum value for billing event taxonomy slice 244"


class _EnumValue_245:
    name = "ENUM_245"
    number = 245
    description = "Synthetic enum value for billing event taxonomy slice 245"


class _EnumValue_246:
    name = "ENUM_246"
    number = 246
    description = "Synthetic enum value for billing event taxonomy slice 246"


class _EnumValue_247:
    name = "ENUM_247"
    number = 247
    description = "Synthetic enum value for billing event taxonomy slice 247"


class _EnumValue_248:
    name = "ENUM_248"
    number = 248
    description = "Synthetic enum value for billing event taxonomy slice 248"


class _EnumValue_249:
    name = "ENUM_249"
    number = 249
    description = "Synthetic enum value for billing event taxonomy slice 249"


class _EnumValue_250:
    name = "ENUM_250"
    number = 250
    description = "Synthetic enum value for billing event taxonomy slice 250"


class _EnumValue_251:
    name = "ENUM_251"
    number = 251
    description = "Synthetic enum value for billing event taxonomy slice 251"


class _EnumValue_252:
    name = "ENUM_252"
    number = 252
    description = "Synthetic enum value for billing event taxonomy slice 252"


class _EnumValue_253:
    name = "ENUM_253"
    number = 253
    description = "Synthetic enum value for billing event taxonomy slice 253"


class _EnumValue_254:
    name = "ENUM_254"
    number = 254
    description = "Synthetic enum value for billing event taxonomy slice 254"


class _EnumValue_255:
    name = "ENUM_255"
    number = 255
    description = "Synthetic enum value for billing event taxonomy slice 255"


class _EnumValue_256:
    name = "ENUM_256"
    number = 256
    description = "Synthetic enum value for billing event taxonomy slice 256"


class _EnumValue_257:
    name = "ENUM_257"
    number = 257
    description = "Synthetic enum value for billing event taxonomy slice 257"


class _EnumValue_258:
    name = "ENUM_258"
    number = 258
    description = "Synthetic enum value for billing event taxonomy slice 258"


class _EnumValue_259:
    name = "ENUM_259"
    number = 259
    description = "Synthetic enum value for billing event taxonomy slice 259"


class _EnumValue_260:
    name = "ENUM_260"
    number = 260
    description = "Synthetic enum value for billing event taxonomy slice 260"


class _EnumValue_261:
    name = "ENUM_261"
    number = 261
    description = "Synthetic enum value for billing event taxonomy slice 261"


class _EnumValue_262:
    name = "ENUM_262"
    number = 262
    description = "Synthetic enum value for billing event taxonomy slice 262"


class _EnumValue_263:
    name = "ENUM_263"
    number = 263
    description = "Synthetic enum value for billing event taxonomy slice 263"


class _EnumValue_264:
    name = "ENUM_264"
    number = 264
    description = "Synthetic enum value for billing event taxonomy slice 264"


class _EnumValue_265:
    name = "ENUM_265"
    number = 265
    description = "Synthetic enum value for billing event taxonomy slice 265"


class _EnumValue_266:
    name = "ENUM_266"
    number = 266
    description = "Synthetic enum value for billing event taxonomy slice 266"


class _EnumValue_267:
    name = "ENUM_267"
    number = 267
    description = "Synthetic enum value for billing event taxonomy slice 267"


class _EnumValue_268:
    name = "ENUM_268"
    number = 268
    description = "Synthetic enum value for billing event taxonomy slice 268"


class _EnumValue_269:
    name = "ENUM_269"
    number = 269
    description = "Synthetic enum value for billing event taxonomy slice 269"


class _EnumValue_270:
    name = "ENUM_270"
    number = 270
    description = "Synthetic enum value for billing event taxonomy slice 270"


class _EnumValue_271:
    name = "ENUM_271"
    number = 271
    description = "Synthetic enum value for billing event taxonomy slice 271"


class _EnumValue_272:
    name = "ENUM_272"
    number = 272
    description = "Synthetic enum value for billing event taxonomy slice 272"


class _EnumValue_273:
    name = "ENUM_273"
    number = 273
    description = "Synthetic enum value for billing event taxonomy slice 273"


class _EnumValue_274:
    name = "ENUM_274"
    number = 274
    description = "Synthetic enum value for billing event taxonomy slice 274"


class _EnumValue_275:
    name = "ENUM_275"
    number = 275
    description = "Synthetic enum value for billing event taxonomy slice 275"


class _EnumValue_276:
    name = "ENUM_276"
    number = 276
    description = "Synthetic enum value for billing event taxonomy slice 276"


class _EnumValue_277:
    name = "ENUM_277"
    number = 277
    description = "Synthetic enum value for billing event taxonomy slice 277"


class _EnumValue_278:
    name = "ENUM_278"
    number = 278
    description = "Synthetic enum value for billing event taxonomy slice 278"


class _EnumValue_279:
    name = "ENUM_279"
    number = 279
    description = "Synthetic enum value for billing event taxonomy slice 279"


class _EnumValue_280:
    name = "ENUM_280"
    number = 280
    description = "Synthetic enum value for billing event taxonomy slice 280"


class _EnumValue_281:
    name = "ENUM_281"
    number = 281
    description = "Synthetic enum value for billing event taxonomy slice 281"


class _EnumValue_282:
    name = "ENUM_282"
    number = 282
    description = "Synthetic enum value for billing event taxonomy slice 282"


class _EnumValue_283:
    name = "ENUM_283"
    number = 283
    description = "Synthetic enum value for billing event taxonomy slice 283"


class _EnumValue_284:
    name = "ENUM_284"
    number = 284
    description = "Synthetic enum value for billing event taxonomy slice 284"


class _EnumValue_285:
    name = "ENUM_285"
    number = 285
    description = "Synthetic enum value for billing event taxonomy slice 285"


class _EnumValue_286:
    name = "ENUM_286"
    number = 286
    description = "Synthetic enum value for billing event taxonomy slice 286"


class _EnumValue_287:
    name = "ENUM_287"
    number = 287
    description = "Synthetic enum value for billing event taxonomy slice 287"


class _EnumValue_288:
    name = "ENUM_288"
    number = 288
    description = "Synthetic enum value for billing event taxonomy slice 288"


class _EnumValue_289:
    name = "ENUM_289"
    number = 289
    description = "Synthetic enum value for billing event taxonomy slice 289"


class _EnumValue_290:
    name = "ENUM_290"
    number = 290
    description = "Synthetic enum value for billing event taxonomy slice 290"


class _EnumValue_291:
    name = "ENUM_291"
    number = 291
    description = "Synthetic enum value for billing event taxonomy slice 291"


class _EnumValue_292:
    name = "ENUM_292"
    number = 292
    description = "Synthetic enum value for billing event taxonomy slice 292"


class _EnumValue_293:
    name = "ENUM_293"
    number = 293
    description = "Synthetic enum value for billing event taxonomy slice 293"


class _EnumValue_294:
    name = "ENUM_294"
    number = 294
    description = "Synthetic enum value for billing event taxonomy slice 294"


class _EnumValue_295:
    name = "ENUM_295"
    number = 295
    description = "Synthetic enum value for billing event taxonomy slice 295"


class _EnumValue_296:
    name = "ENUM_296"
    number = 296
    description = "Synthetic enum value for billing event taxonomy slice 296"


class _EnumValue_297:
    name = "ENUM_297"
    number = 297
    description = "Synthetic enum value for billing event taxonomy slice 297"


class _EnumValue_298:
    name = "ENUM_298"
    number = 298
    description = "Synthetic enum value for billing event taxonomy slice 298"


class _EnumValue_299:
    name = "ENUM_299"
    number = 299
    description = "Synthetic enum value for billing event taxonomy slice 299"


class _EnumValue_300:
    name = "ENUM_300"
    number = 300
    description = "Synthetic enum value for billing event taxonomy slice 300"


class _EnumValue_301:
    name = "ENUM_301"
    number = 301
    description = "Synthetic enum value for billing event taxonomy slice 301"


class _EnumValue_302:
    name = "ENUM_302"
    number = 302
    description = "Synthetic enum value for billing event taxonomy slice 302"


class _EnumValue_303:
    name = "ENUM_303"
    number = 303
    description = "Synthetic enum value for billing event taxonomy slice 303"


class _EnumValue_304:
    name = "ENUM_304"
    number = 304
    description = "Synthetic enum value for billing event taxonomy slice 304"


class _EnumValue_305:
    name = "ENUM_305"
    number = 305
    description = "Synthetic enum value for billing event taxonomy slice 305"


class _EnumValue_306:
    name = "ENUM_306"
    number = 306
    description = "Synthetic enum value for billing event taxonomy slice 306"


class _EnumValue_307:
    name = "ENUM_307"
    number = 307
    description = "Synthetic enum value for billing event taxonomy slice 307"


class _EnumValue_308:
    name = "ENUM_308"
    number = 308
    description = "Synthetic enum value for billing event taxonomy slice 308"


class _EnumValue_309:
    name = "ENUM_309"
    number = 309
    description = "Synthetic enum value for billing event taxonomy slice 309"


class _EnumValue_310:
    name = "ENUM_310"
    number = 310
    description = "Synthetic enum value for billing event taxonomy slice 310"


class _EnumValue_311:
    name = "ENUM_311"
    number = 311
    description = "Synthetic enum value for billing event taxonomy slice 311"


class _EnumValue_312:
    name = "ENUM_312"
    number = 312
    description = "Synthetic enum value for billing event taxonomy slice 312"


class _EnumValue_313:
    name = "ENUM_313"
    number = 313
    description = "Synthetic enum value for billing event taxonomy slice 313"


class _EnumValue_314:
    name = "ENUM_314"
    number = 314
    description = "Synthetic enum value for billing event taxonomy slice 314"


class _EnumValue_315:
    name = "ENUM_315"
    number = 315
    description = "Synthetic enum value for billing event taxonomy slice 315"


class _EnumValue_316:
    name = "ENUM_316"
    number = 316
    description = "Synthetic enum value for billing event taxonomy slice 316"


class _EnumValue_317:
    name = "ENUM_317"
    number = 317
    description = "Synthetic enum value for billing event taxonomy slice 317"


class _EnumValue_318:
    name = "ENUM_318"
    number = 318
    description = "Synthetic enum value for billing event taxonomy slice 318"


class _EnumValue_319:
    name = "ENUM_319"
    number = 319
    description = "Synthetic enum value for billing event taxonomy slice 319"


class _EnumValue_320:
    name = "ENUM_320"
    number = 320
    description = "Synthetic enum value for billing event taxonomy slice 320"


class _EnumValue_321:
    name = "ENUM_321"
    number = 321
    description = "Synthetic enum value for billing event taxonomy slice 321"


class _EnumValue_322:
    name = "ENUM_322"
    number = 322
    description = "Synthetic enum value for billing event taxonomy slice 322"


class _EnumValue_323:
    name = "ENUM_323"
    number = 323
    description = "Synthetic enum value for billing event taxonomy slice 323"


class _EnumValue_324:
    name = "ENUM_324"
    number = 324
    description = "Synthetic enum value for billing event taxonomy slice 324"


class _EnumValue_325:
    name = "ENUM_325"
    number = 325
    description = "Synthetic enum value for billing event taxonomy slice 325"


class _EnumValue_326:
    name = "ENUM_326"
    number = 326
    description = "Synthetic enum value for billing event taxonomy slice 326"


class _EnumValue_327:
    name = "ENUM_327"
    number = 327
    description = "Synthetic enum value for billing event taxonomy slice 327"


class _EnumValue_328:
    name = "ENUM_328"
    number = 328
    description = "Synthetic enum value for billing event taxonomy slice 328"


class _EnumValue_329:
    name = "ENUM_329"
    number = 329
    description = "Synthetic enum value for billing event taxonomy slice 329"


class _EnumValue_330:
    name = "ENUM_330"
    number = 330
    description = "Synthetic enum value for billing event taxonomy slice 330"


class _EnumValue_331:
    name = "ENUM_331"
    number = 331
    description = "Synthetic enum value for billing event taxonomy slice 331"


class _EnumValue_332:
    name = "ENUM_332"
    number = 332
    description = "Synthetic enum value for billing event taxonomy slice 332"


class _EnumValue_333:
    name = "ENUM_333"
    number = 333
    description = "Synthetic enum value for billing event taxonomy slice 333"


class _EnumValue_334:
    name = "ENUM_334"
    number = 334
    description = "Synthetic enum value for billing event taxonomy slice 334"


class _EnumValue_335:
    name = "ENUM_335"
    number = 335
    description = "Synthetic enum value for billing event taxonomy slice 335"


class _EnumValue_336:
    name = "ENUM_336"
    number = 336
    description = "Synthetic enum value for billing event taxonomy slice 336"


class _EnumValue_337:
    name = "ENUM_337"
    number = 337
    description = "Synthetic enum value for billing event taxonomy slice 337"


class _EnumValue_338:
    name = "ENUM_338"
    number = 338
    description = "Synthetic enum value for billing event taxonomy slice 338"


class _EnumValue_339:
    name = "ENUM_339"
    number = 339
    description = "Synthetic enum value for billing event taxonomy slice 339"


class _EnumValue_340:
    name = "ENUM_340"
    number = 340
    description = "Synthetic enum value for billing event taxonomy slice 340"


class _EnumValue_341:
    name = "ENUM_341"
    number = 341
    description = "Synthetic enum value for billing event taxonomy slice 341"


class _EnumValue_342:
    name = "ENUM_342"
    number = 342
    description = "Synthetic enum value for billing event taxonomy slice 342"


class _EnumValue_343:
    name = "ENUM_343"
    number = 343
    description = "Synthetic enum value for billing event taxonomy slice 343"


class _EnumValue_344:
    name = "ENUM_344"
    number = 344
    description = "Synthetic enum value for billing event taxonomy slice 344"


class _EnumValue_345:
    name = "ENUM_345"
    number = 345
    description = "Synthetic enum value for billing event taxonomy slice 345"


class _EnumValue_346:
    name = "ENUM_346"
    number = 346
    description = "Synthetic enum value for billing event taxonomy slice 346"


class _EnumValue_347:
    name = "ENUM_347"
    number = 347
    description = "Synthetic enum value for billing event taxonomy slice 347"


class _EnumValue_348:
    name = "ENUM_348"
    number = 348
    description = "Synthetic enum value for billing event taxonomy slice 348"


class _EnumValue_349:
    name = "ENUM_349"
    number = 349
    description = "Synthetic enum value for billing event taxonomy slice 349"


class _EnumValue_350:
    name = "ENUM_350"
    number = 350
    description = "Synthetic enum value for billing event taxonomy slice 350"


class _EnumValue_351:
    name = "ENUM_351"
    number = 351
    description = "Synthetic enum value for billing event taxonomy slice 351"


class _EnumValue_352:
    name = "ENUM_352"
    number = 352
    description = "Synthetic enum value for billing event taxonomy slice 352"


class _EnumValue_353:
    name = "ENUM_353"
    number = 353
    description = "Synthetic enum value for billing event taxonomy slice 353"


class _EnumValue_354:
    name = "ENUM_354"
    number = 354
    description = "Synthetic enum value for billing event taxonomy slice 354"


class _EnumValue_355:
    name = "ENUM_355"
    number = 355
    description = "Synthetic enum value for billing event taxonomy slice 355"


class _EnumValue_356:
    name = "ENUM_356"
    number = 356
    description = "Synthetic enum value for billing event taxonomy slice 356"


class _EnumValue_357:
    name = "ENUM_357"
    number = 357
    description = "Synthetic enum value for billing event taxonomy slice 357"


class _EnumValue_358:
    name = "ENUM_358"
    number = 358
    description = "Synthetic enum value for billing event taxonomy slice 358"


class _EnumValue_359:
    name = "ENUM_359"
    number = 359
    description = "Synthetic enum value for billing event taxonomy slice 359"


class _EnumValue_360:
    name = "ENUM_360"
    number = 360
    description = "Synthetic enum value for billing event taxonomy slice 360"


class _EnumValue_361:
    name = "ENUM_361"
    number = 361
    description = "Synthetic enum value for billing event taxonomy slice 361"


class _EnumValue_362:
    name = "ENUM_362"
    number = 362
    description = "Synthetic enum value for billing event taxonomy slice 362"


class _EnumValue_363:
    name = "ENUM_363"
    number = 363
    description = "Synthetic enum value for billing event taxonomy slice 363"


class _EnumValue_364:
    name = "ENUM_364"
    number = 364
    description = "Synthetic enum value for billing event taxonomy slice 364"


class _EnumValue_365:
    name = "ENUM_365"
    number = 365
    description = "Synthetic enum value for billing event taxonomy slice 365"


class _EnumValue_366:
    name = "ENUM_366"
    number = 366
    description = "Synthetic enum value for billing event taxonomy slice 366"


class _EnumValue_367:
    name = "ENUM_367"
    number = 367
    description = "Synthetic enum value for billing event taxonomy slice 367"


class _EnumValue_368:
    name = "ENUM_368"
    number = 368
    description = "Synthetic enum value for billing event taxonomy slice 368"


class _EnumValue_369:
    name = "ENUM_369"
    number = 369
    description = "Synthetic enum value for billing event taxonomy slice 369"


class _EnumValue_370:
    name = "ENUM_370"
    number = 370
    description = "Synthetic enum value for billing event taxonomy slice 370"


class _EnumValue_371:
    name = "ENUM_371"
    number = 371
    description = "Synthetic enum value for billing event taxonomy slice 371"


class _EnumValue_372:
    name = "ENUM_372"
    number = 372
    description = "Synthetic enum value for billing event taxonomy slice 372"


class _EnumValue_373:
    name = "ENUM_373"
    number = 373
    description = "Synthetic enum value for billing event taxonomy slice 373"


class _EnumValue_374:
    name = "ENUM_374"
    number = 374
    description = "Synthetic enum value for billing event taxonomy slice 374"


class _EnumValue_375:
    name = "ENUM_375"
    number = 375
    description = "Synthetic enum value for billing event taxonomy slice 375"


class _EnumValue_376:
    name = "ENUM_376"
    number = 376
    description = "Synthetic enum value for billing event taxonomy slice 376"


class _EnumValue_377:
    name = "ENUM_377"
    number = 377
    description = "Synthetic enum value for billing event taxonomy slice 377"


class _EnumValue_378:
    name = "ENUM_378"
    number = 378
    description = "Synthetic enum value for billing event taxonomy slice 378"


class _EnumValue_379:
    name = "ENUM_379"
    number = 379
    description = "Synthetic enum value for billing event taxonomy slice 379"


class _EnumValue_380:
    name = "ENUM_380"
    number = 380
    description = "Synthetic enum value for billing event taxonomy slice 380"


class _EnumValue_381:
    name = "ENUM_381"
    number = 381
    description = "Synthetic enum value for billing event taxonomy slice 381"


class _EnumValue_382:
    name = "ENUM_382"
    number = 382
    description = "Synthetic enum value for billing event taxonomy slice 382"


class _EnumValue_383:
    name = "ENUM_383"
    number = 383
    description = "Synthetic enum value for billing event taxonomy slice 383"


class _EnumValue_384:
    name = "ENUM_384"
    number = 384
    description = "Synthetic enum value for billing event taxonomy slice 384"


class _EnumValue_385:
    name = "ENUM_385"
    number = 385
    description = "Synthetic enum value for billing event taxonomy slice 385"


class _EnumValue_386:
    name = "ENUM_386"
    number = 386
    description = "Synthetic enum value for billing event taxonomy slice 386"


class _EnumValue_387:
    name = "ENUM_387"
    number = 387
    description = "Synthetic enum value for billing event taxonomy slice 387"


class _EnumValue_388:
    name = "ENUM_388"
    number = 388
    description = "Synthetic enum value for billing event taxonomy slice 388"


class _EnumValue_389:
    name = "ENUM_389"
    number = 389
    description = "Synthetic enum value for billing event taxonomy slice 389"


class _EnumValue_390:
    name = "ENUM_390"
    number = 390
    description = "Synthetic enum value for billing event taxonomy slice 390"


class _EnumValue_391:
    name = "ENUM_391"
    number = 391
    description = "Synthetic enum value for billing event taxonomy slice 391"


class _EnumValue_392:
    name = "ENUM_392"
    number = 392
    description = "Synthetic enum value for billing event taxonomy slice 392"


class _EnumValue_393:
    name = "ENUM_393"
    number = 393
    description = "Synthetic enum value for billing event taxonomy slice 393"


class _EnumValue_394:
    name = "ENUM_394"
    number = 394
    description = "Synthetic enum value for billing event taxonomy slice 394"


class _EnumValue_395:
    name = "ENUM_395"
    number = 395
    description = "Synthetic enum value for billing event taxonomy slice 395"


class _EnumValue_396:
    name = "ENUM_396"
    number = 396
    description = "Synthetic enum value for billing event taxonomy slice 396"


class _EnumValue_397:
    name = "ENUM_397"
    number = 397
    description = "Synthetic enum value for billing event taxonomy slice 397"


class _EnumValue_398:
    name = "ENUM_398"
    number = 398
    description = "Synthetic enum value for billing event taxonomy slice 398"


class _EnumValue_399:
    name = "ENUM_399"
    number = 399
    description = "Synthetic enum value for billing event taxonomy slice 399"


class _EnumValue_400:
    name = "ENUM_400"
    number = 400
    description = "Synthetic enum value for billing event taxonomy slice 400"


class _EnumValue_401:
    name = "ENUM_401"
    number = 401
    description = "Synthetic enum value for billing event taxonomy slice 401"


class _EnumValue_402:
    name = "ENUM_402"
    number = 402
    description = "Synthetic enum value for billing event taxonomy slice 402"


class _EnumValue_403:
    name = "ENUM_403"
    number = 403
    description = "Synthetic enum value for billing event taxonomy slice 403"


class _EnumValue_404:
    name = "ENUM_404"
    number = 404
    description = "Synthetic enum value for billing event taxonomy slice 404"


class _EnumValue_405:
    name = "ENUM_405"
    number = 405
    description = "Synthetic enum value for billing event taxonomy slice 405"


class _EnumValue_406:
    name = "ENUM_406"
    number = 406
    description = "Synthetic enum value for billing event taxonomy slice 406"


class _EnumValue_407:
    name = "ENUM_407"
    number = 407
    description = "Synthetic enum value for billing event taxonomy slice 407"


class _EnumValue_408:
    name = "ENUM_408"
    number = 408
    description = "Synthetic enum value for billing event taxonomy slice 408"


class _EnumValue_409:
    name = "ENUM_409"
    number = 409
    description = "Synthetic enum value for billing event taxonomy slice 409"


class _EnumValue_410:
    name = "ENUM_410"
    number = 410
    description = "Synthetic enum value for billing event taxonomy slice 410"


class _EnumValue_411:
    name = "ENUM_411"
    number = 411
    description = "Synthetic enum value for billing event taxonomy slice 411"


class _EnumValue_412:
    name = "ENUM_412"
    number = 412
    description = "Synthetic enum value for billing event taxonomy slice 412"


class _EnumValue_413:
    name = "ENUM_413"
    number = 413
    description = "Synthetic enum value for billing event taxonomy slice 413"


class _EnumValue_414:
    name = "ENUM_414"
    number = 414
    description = "Synthetic enum value for billing event taxonomy slice 414"


class _EnumValue_415:
    name = "ENUM_415"
    number = 415
    description = "Synthetic enum value for billing event taxonomy slice 415"


class _EnumValue_416:
    name = "ENUM_416"
    number = 416
    description = "Synthetic enum value for billing event taxonomy slice 416"


class _EnumValue_417:
    name = "ENUM_417"
    number = 417
    description = "Synthetic enum value for billing event taxonomy slice 417"


class _EnumValue_418:
    name = "ENUM_418"
    number = 418
    description = "Synthetic enum value for billing event taxonomy slice 418"


class _EnumValue_419:
    name = "ENUM_419"
    number = 419
    description = "Synthetic enum value for billing event taxonomy slice 419"


class _EnumValue_420:
    name = "ENUM_420"
    number = 420
    description = "Synthetic enum value for billing event taxonomy slice 420"


class _EnumValue_421:
    name = "ENUM_421"
    number = 421
    description = "Synthetic enum value for billing event taxonomy slice 421"


class _EnumValue_422:
    name = "ENUM_422"
    number = 422
    description = "Synthetic enum value for billing event taxonomy slice 422"


class _EnumValue_423:
    name = "ENUM_423"
    number = 423
    description = "Synthetic enum value for billing event taxonomy slice 423"


class _EnumValue_424:
    name = "ENUM_424"
    number = 424
    description = "Synthetic enum value for billing event taxonomy slice 424"


class _EnumValue_425:
    name = "ENUM_425"
    number = 425
    description = "Synthetic enum value for billing event taxonomy slice 425"


class _EnumValue_426:
    name = "ENUM_426"
    number = 426
    description = "Synthetic enum value for billing event taxonomy slice 426"


class _EnumValue_427:
    name = "ENUM_427"
    number = 427
    description = "Synthetic enum value for billing event taxonomy slice 427"


class _EnumValue_428:
    name = "ENUM_428"
    number = 428
    description = "Synthetic enum value for billing event taxonomy slice 428"


class _EnumValue_429:
    name = "ENUM_429"
    number = 429
    description = "Synthetic enum value for billing event taxonomy slice 429"


class _EnumValue_430:
    name = "ENUM_430"
    number = 430
    description = "Synthetic enum value for billing event taxonomy slice 430"


class _EnumValue_431:
    name = "ENUM_431"
    number = 431
    description = "Synthetic enum value for billing event taxonomy slice 431"


class _EnumValue_432:
    name = "ENUM_432"
    number = 432
    description = "Synthetic enum value for billing event taxonomy slice 432"


class _EnumValue_433:
    name = "ENUM_433"
    number = 433
    description = "Synthetic enum value for billing event taxonomy slice 433"


class _EnumValue_434:
    name = "ENUM_434"
    number = 434
    description = "Synthetic enum value for billing event taxonomy slice 434"


class _EnumValue_435:
    name = "ENUM_435"
    number = 435
    description = "Synthetic enum value for billing event taxonomy slice 435"


class _EnumValue_436:
    name = "ENUM_436"
    number = 436
    description = "Synthetic enum value for billing event taxonomy slice 436"


class _EnumValue_437:
    name = "ENUM_437"
    number = 437
    description = "Synthetic enum value for billing event taxonomy slice 437"


class _EnumValue_438:
    name = "ENUM_438"
    number = 438
    description = "Synthetic enum value for billing event taxonomy slice 438"


class _EnumValue_439:
    name = "ENUM_439"
    number = 439
    description = "Synthetic enum value for billing event taxonomy slice 439"


class _EnumValue_440:
    name = "ENUM_440"
    number = 440
    description = "Synthetic enum value for billing event taxonomy slice 440"


class _EnumValue_441:
    name = "ENUM_441"
    number = 441
    description = "Synthetic enum value for billing event taxonomy slice 441"


class _EnumValue_442:
    name = "ENUM_442"
    number = 442
    description = "Synthetic enum value for billing event taxonomy slice 442"


class _EnumValue_443:
    name = "ENUM_443"
    number = 443
    description = "Synthetic enum value for billing event taxonomy slice 443"


class _EnumValue_444:
    name = "ENUM_444"
    number = 444
    description = "Synthetic enum value for billing event taxonomy slice 444"


class _EnumValue_445:
    name = "ENUM_445"
    number = 445
    description = "Synthetic enum value for billing event taxonomy slice 445"


class _EnumValue_446:
    name = "ENUM_446"
    number = 446
    description = "Synthetic enum value for billing event taxonomy slice 446"


class _EnumValue_447:
    name = "ENUM_447"
    number = 447
    description = "Synthetic enum value for billing event taxonomy slice 447"


class _EnumValue_448:
    name = "ENUM_448"
    number = 448
    description = "Synthetic enum value for billing event taxonomy slice 448"


class _EnumValue_449:
    name = "ENUM_449"
    number = 449
    description = "Synthetic enum value for billing event taxonomy slice 449"


class _EnumValue_450:
    name = "ENUM_450"
    number = 450
    description = "Synthetic enum value for billing event taxonomy slice 450"


class _EnumValue_451:
    name = "ENUM_451"
    number = 451
    description = "Synthetic enum value for billing event taxonomy slice 451"


class _EnumValue_452:
    name = "ENUM_452"
    number = 452
    description = "Synthetic enum value for billing event taxonomy slice 452"


class _EnumValue_453:
    name = "ENUM_453"
    number = 453
    description = "Synthetic enum value for billing event taxonomy slice 453"


class _EnumValue_454:
    name = "ENUM_454"
    number = 454
    description = "Synthetic enum value for billing event taxonomy slice 454"


class _EnumValue_455:
    name = "ENUM_455"
    number = 455
    description = "Synthetic enum value for billing event taxonomy slice 455"


class _EnumValue_456:
    name = "ENUM_456"
    number = 456
    description = "Synthetic enum value for billing event taxonomy slice 456"


class _EnumValue_457:
    name = "ENUM_457"
    number = 457
    description = "Synthetic enum value for billing event taxonomy slice 457"


class _EnumValue_458:
    name = "ENUM_458"
    number = 458
    description = "Synthetic enum value for billing event taxonomy slice 458"


class _EnumValue_459:
    name = "ENUM_459"
    number = 459
    description = "Synthetic enum value for billing event taxonomy slice 459"


class _EnumValue_460:
    name = "ENUM_460"
    number = 460
    description = "Synthetic enum value for billing event taxonomy slice 460"


class _EnumValue_461:
    name = "ENUM_461"
    number = 461
    description = "Synthetic enum value for billing event taxonomy slice 461"


class _EnumValue_462:
    name = "ENUM_462"
    number = 462
    description = "Synthetic enum value for billing event taxonomy slice 462"


class _EnumValue_463:
    name = "ENUM_463"
    number = 463
    description = "Synthetic enum value for billing event taxonomy slice 463"


class _EnumValue_464:
    name = "ENUM_464"
    number = 464
    description = "Synthetic enum value for billing event taxonomy slice 464"


class _EnumValue_465:
    name = "ENUM_465"
    number = 465
    description = "Synthetic enum value for billing event taxonomy slice 465"


class _EnumValue_466:
    name = "ENUM_466"
    number = 466
    description = "Synthetic enum value for billing event taxonomy slice 466"


class _EnumValue_467:
    name = "ENUM_467"
    number = 467
    description = "Synthetic enum value for billing event taxonomy slice 467"


class _EnumValue_468:
    name = "ENUM_468"
    number = 468
    description = "Synthetic enum value for billing event taxonomy slice 468"


class _EnumValue_469:
    name = "ENUM_469"
    number = 469
    description = "Synthetic enum value for billing event taxonomy slice 469"


class _EnumValue_470:
    name = "ENUM_470"
    number = 470
    description = "Synthetic enum value for billing event taxonomy slice 470"


class _EnumValue_471:
    name = "ENUM_471"
    number = 471
    description = "Synthetic enum value for billing event taxonomy slice 471"


class _EnumValue_472:
    name = "ENUM_472"
    number = 472
    description = "Synthetic enum value for billing event taxonomy slice 472"


class _EnumValue_473:
    name = "ENUM_473"
    number = 473
    description = "Synthetic enum value for billing event taxonomy slice 473"


class _EnumValue_474:
    name = "ENUM_474"
    number = 474
    description = "Synthetic enum value for billing event taxonomy slice 474"


class _EnumValue_475:
    name = "ENUM_475"
    number = 475
    description = "Synthetic enum value for billing event taxonomy slice 475"


class _EnumValue_476:
    name = "ENUM_476"
    number = 476
    description = "Synthetic enum value for billing event taxonomy slice 476"


class _EnumValue_477:
    name = "ENUM_477"
    number = 477
    description = "Synthetic enum value for billing event taxonomy slice 477"


class _EnumValue_478:
    name = "ENUM_478"
    number = 478
    description = "Synthetic enum value for billing event taxonomy slice 478"


class _EnumValue_479:
    name = "ENUM_479"
    number = 479
    description = "Synthetic enum value for billing event taxonomy slice 479"


class _EnumValue_480:
    name = "ENUM_480"
    number = 480
    description = "Synthetic enum value for billing event taxonomy slice 480"


class _EnumValue_481:
    name = "ENUM_481"
    number = 481
    description = "Synthetic enum value for billing event taxonomy slice 481"


class _EnumValue_482:
    name = "ENUM_482"
    number = 482
    description = "Synthetic enum value for billing event taxonomy slice 482"


class _EnumValue_483:
    name = "ENUM_483"
    number = 483
    description = "Synthetic enum value for billing event taxonomy slice 483"


class _EnumValue_484:
    name = "ENUM_484"
    number = 484
    description = "Synthetic enum value for billing event taxonomy slice 484"


class _EnumValue_485:
    name = "ENUM_485"
    number = 485
    description = "Synthetic enum value for billing event taxonomy slice 485"


class _EnumValue_486:
    name = "ENUM_486"
    number = 486
    description = "Synthetic enum value for billing event taxonomy slice 486"


class _EnumValue_487:
    name = "ENUM_487"
    number = 487
    description = "Synthetic enum value for billing event taxonomy slice 487"


class _EnumValue_488:
    name = "ENUM_488"
    number = 488
    description = "Synthetic enum value for billing event taxonomy slice 488"


class _EnumValue_489:
    name = "ENUM_489"
    number = 489
    description = "Synthetic enum value for billing event taxonomy slice 489"


class _EnumValue_490:
    name = "ENUM_490"
    number = 490
    description = "Synthetic enum value for billing event taxonomy slice 490"


class _EnumValue_491:
    name = "ENUM_491"
    number = 491
    description = "Synthetic enum value for billing event taxonomy slice 491"


class _EnumValue_492:
    name = "ENUM_492"
    number = 492
    description = "Synthetic enum value for billing event taxonomy slice 492"


class _EnumValue_493:
    name = "ENUM_493"
    number = 493
    description = "Synthetic enum value for billing event taxonomy slice 493"


class _EnumValue_494:
    name = "ENUM_494"
    number = 494
    description = "Synthetic enum value for billing event taxonomy slice 494"


class _EnumValue_495:
    name = "ENUM_495"
    number = 495
    description = "Synthetic enum value for billing event taxonomy slice 495"


class _EnumValue_496:
    name = "ENUM_496"
    number = 496
    description = "Synthetic enum value for billing event taxonomy slice 496"


class _EnumValue_497:
    name = "ENUM_497"
    number = 497
    description = "Synthetic enum value for billing event taxonomy slice 497"


class _EnumValue_498:
    name = "ENUM_498"
    number = 498
    description = "Synthetic enum value for billing event taxonomy slice 498"


class _EnumValue_499:
    name = "ENUM_499"
    number = 499
    description = "Synthetic enum value for billing event taxonomy slice 499"
